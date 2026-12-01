// "Instruments": a match-cut film made only from public-domain photographs.
// Every shot is matched on one circle. At each cut the outgoing circle and
// the incoming one have the same centre and radius on screen, so the shape
// carries straight through while the century changes. This page draws one
// frame at a time with WebGL2: a few jittered samples across a half-frame
// shutter (motion blur on the fast pull-backs), then a single grade.
'use strict';

const VS = `#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// One sample of one shot, in linear light.
const SHOT_FS = `#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform vec2 uImageSize, uRes, uCentre, uJitter;
uniform vec4 uCircle;
uniform float uRadius, uAngle, uExposure, uMaskType, uEdge, uFeather, uFade;
out vec4 outColor;
vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) + uJitter;
  vec2 d = (p - uCentre) / uRadius;
  float c = cos(-uAngle), s = sin(-uAngle);
  vec2 q = vec2(c * d.x - s * d.y, s * d.x + c * d.y);
  vec2 src = uCircle.xy + q * uCircle.zw;
  vec2 uv = src / uImageSize;
  vec3 colour = toLinear(texture(uImage, uv).rgb) * uExposure;
  // Fade out at the photograph's own borders, so no edge ever shows.
  vec2 edge = min(uv, 1.0 - uv);
  float inside = smoothstep(0.0, uFade, edge.x) * smoothstep(0.0, uFade, edge.y);
  float keep = inside;
  if (uMaskType > 0.5) keep *= 1.0 - smoothstep(uEdge - uFeather, uEdge + uFeather, length(q));
  // Premultiplied: the grade lays the photograph over the night.
  outColor = vec4(colour * keep, keep);
}`;

const COPY_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
out vec4 outColor;
void main() { outColor = texture(uTex, vUv); }`;

// The look: archival warmth in the highlights, cooler shadows, a filmic
// curve with true blacks, the photograph laid over the site's own night, a
// quiet band across the middle for the live headline, vignette and grain.
const GRADE_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec3 uNight;
uniform float uFrame, uBand, uGrain;
out vec4 outColor;
// Filmic curve (Narkowicz's ACES fit): a toe that keeps blacks black.
vec3 film(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
vec3 toSrgb(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
float hash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
void main() {
  vec4 s = texture(uTex, vUv);
  float a = clamp(s.a, 0.0, 1.0);
  vec3 c = a > 0.0005 ? s.rgb / a : vec3(0.0);
  float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
  // Archival colour: a little less saturation, warm highlights, cool shade.
  c = mix(vec3(luma), c, 0.8);
  vec3 shadowTint = vec3(0.9, 0.94, 1.1);
  vec3 lightTint = vec3(1.06, 1.0, 0.88);
  c *= mix(shadowTint, lightTint, smoothstep(0.02, 0.5, luma));
  // The headline's band.
  float v = 1.0 - vUv.y;
  float band = 1.0 - smoothstep(0.08, 0.26, abs(v - 0.5));
  c *= 1.0 - uBand * band;
  vec3 o = mix(uNight, toSrgb(film(c * 0.85)), a);
  vec2 q = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  o *= 1.0 - 0.3 * smoothstep(0.4, 1.0, length(q * vec2(0.8, 1.0)));
  // Fine grain, new every other frame, strongest in the mid-tones.
  float g = hash(vec3(gl_FragCoord.xy, floor(uFrame / 2.0))) - 0.5;
  float y = dot(o, vec3(0.299, 0.587, 0.114));
  o += g * uGrain * (0.35 + 1.3 * y * (1.0 - y));
  // Static dither so the dark falls never band.
  o += (hash(vec3(gl_FragCoord.xy, 7.0)) + hash(vec3(gl_FragCoord.yx, 3.0)) - 1.0) / 255.0;
  outColor = vec4(o, 1.0);
}`;

const EASE = {
  linear: (p) => p,
  out: (p) => 1 - (1 - p) ** 3,
  inOut: (p) => 0.5 - 0.5 * Math.cos(Math.PI * p),
};
const halton = (i, b) => {
  let f = 1;
  let r = 0;
  for (let n = i; n > 0; n = Math.floor(n / b)) {
    f /= b;
    r += f * (n % b);
  }
  return r;
};

async function createFilm(
  canvas,
  { width, height, film, prepared, samples, radiusScale = 1 },
) {
  canvas.width = width;
  canvas.height = height;
  const gl = canvas.getContext('webgl2', {
    antialias: false,
    preserveDrawingBuffer: true,
  });
  if (!gl.getExtension('EXT_color_buffer_float'))
    throw new Error('No float targets');
  const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  let lost = false;
  canvas.addEventListener('webglcontextlost', () => (lost = true));

  const program = (fs) => {
    const p = gl.createProgram();
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VS],
      [gl.FRAGMENT_SHADER, fs],
    ]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
        throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(p));
    const cache = {};
    return {
      p,
      u: (n) =>
        n in cache ? cache[n] : (cache[n] = gl.getUniformLocation(p, n)),
    };
  };
  const shotProgram = program(SHOT_FS);
  const copyProgram = program(COPY_FS);
  const gradeProgram = program(GRADE_FS);
  const vao = gl.createVertexArray();

  const target = (internal, type) => {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      internal,
      width,
      height,
      0,
      gl.RGBA,
      type,
      null,
    );
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
      gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      tex,
      0,
    );
    return { tex, fbo };
  };
  const sample = target(gl.RGBA16F, gl.HALF_FLOAT);
  const sum = target(gl.RGBA32F, gl.FLOAT);

  // Shots in frame order, each with its first and last frame.
  let start = 0;
  const shots = film.shots.map((shot) => {
    const prep = prepared.find((p) => p.id === shot.id);
    const s = { ...shot, prep, first: start, last: start + shot.frames };
    start += shot.frames;
    return s;
  });
  const total = start;
  // Exposure: pull every shot most of the way toward the same brightness,
  // so fast cuts never flicker, then apply the shot's own trim.
  for (const s of shots)
    s.gain =
      Math.min(2.2, Math.max(0.4, (0.13 / s.prep.luminance) ** 0.6)) *
      s.exposure;

  // Only the current shot's photograph is held on the GPU.
  let loaded = { id: null, tex: null };
  async function textureFor(shot) {
    if (loaded.id === shot.id) return loaded.tex;
    if (loaded.tex) gl.deleteTexture(loaded.tex);
    const image = new Image();
    image.src = shot.prep.file;
    await image.decode();
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, image);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR,
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (aniso)
      gl.texParameterf(
        gl.TEXTURE_2D,
        aniso.TEXTURE_MAX_ANISOTROPY_EXT,
        Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)),
      );
    loaded = { id: shot.id, tex };
    return tex;
  }

  // Where the circle is, how big and how turned, at a (fractional) frame.
  const span = (v, e) => (Array.isArray(v) ? v[0] + (v[1] - v[0]) * e : v);
  function pose(shot, f) {
    const p = Math.min(1, Math.max(0, (f - shot.first) / shot.frames));
    const e = EASE[shot.ease](p);
    const [r0, r1] = shot.radius;
    const unit = Math.min(width, height) * radiusScale;
    // Zoom is eased in log space, so it reads as an even push or pull.
    return {
      radius: unit * r0 * (r1 / r0) ** e,
      angle: ((shot.spin * Math.PI) / 180) * e,
      // The iris can open (or close) across the shot: [first, last].
      edge: span(shot.mask.edge ?? 1, e),
      feather: span(shot.mask.feather ?? 0.02, e),
    };
  }

  async function render(frame) {
    const n = ((frame % total) + total) % total;
    const shot = shots.find((s) => n >= s.first && n < s.last);
    const tex = await textureFor(shot);
    const sp = shotProgram;
    gl.bindVertexArray(vao);
    for (let k = 0; k < samples; k++) {
      // A half-frame shutter, never reaching across a cut.
      const f = Math.min(n + (k / samples) * 0.5, shot.last - 0.001);
      const { radius, angle, edge, feather } = pose(shot, f);
      gl.useProgram(sp.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, sample.fbo);
      gl.viewport(0, 0, width, height);
      gl.disable(gl.BLEND);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(sp.u('uImage'), 0);
      gl.uniform2f(sp.u('uImageSize'), shot.prep.size[0], shot.prep.size[1]);
      gl.uniform2f(sp.u('uRes'), width, height);
      gl.uniform2f(sp.u('uCentre'), width / 2, height / 2);
      gl.uniform2f(
        sp.u('uJitter'),
        halton(k + 1, 2) - 0.5,
        halton(k + 1, 3) - 0.5,
      );
      const c = shot.prep.circle;
      gl.uniform4f(sp.u('uCircle'), c.cx, c.cy, c.rx, c.ry);
      gl.uniform1f(sp.u('uRadius'), radius);
      gl.uniform1f(sp.u('uAngle'), angle);
      gl.uniform1f(sp.u('uExposure'), shot.gain);
      gl.uniform1f(sp.u('uMaskType'), shot.mask.type === 'iris' ? 1 : 0);
      gl.uniform1f(sp.u('uEdge'), edge);
      gl.uniform1f(sp.u('uFeather'), feather);
      gl.uniform1f(sp.u('uFade'), shot.mask.fade || 0.03);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      // Running average.
      gl.useProgram(copyProgram.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, sum.fbo);
      gl.enable(gl.BLEND);
      gl.blendColor(0, 0, 0, 1 / (k + 1));
      gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA);
      gl.bindTexture(gl.TEXTURE_2D, sample.tex);
      gl.uniform1i(copyProgram.u('uTex'), 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.disable(gl.BLEND);
    }
    const g = gradeProgram;
    gl.useProgram(g.p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, width, height);
    gl.bindTexture(gl.TEXTURE_2D, sum.tex);
    gl.uniform1i(g.u('uTex'), 0);
    gl.uniform2f(g.u('uRes'), width, height);
    gl.uniform3fv(g.u('uNight'), film.night);
    gl.uniform1f(g.u('uFrame'), n);
    gl.uniform1f(g.u('uBand'), 0.5);
    gl.uniform1f(g.u('uGrain'), 0.022);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.finish();
    if (lost || gl.isContextLost() || gl.getError())
      throw new Error('WebGL failed');
    return { url: canvas.toDataURL('image/png'), shot: shot.id };
  }

  return { render, total };
}
