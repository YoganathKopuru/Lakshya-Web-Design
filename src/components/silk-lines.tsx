import type { CSSProperties } from 'react';

/**
 * Bundles of fine curves that draw themselves in, like threads of silk at the
 * edges of a panel. Pure SVG + CSS (see .silk in globals.css): each thread is
 * normalised with pathLength=1 so the draw-in is the same on every curve, and
 * the threads are staggered so the bundle unfurls rather than appears.
 *
 * Each bundle is its own <svg>, a third of the panel wide, and the sway moves
 * that whole element. The graphics chip then slides a finished picture; when
 * groups swayed inside one panel-wide SVG, every frame repainted the panel
 * and held integrated graphics under 20 fps. For the same reason the fade at
 * the edges is painted into the strokes rather than added as a CSS mask.
 */
const THREADS = 16;

type Side = 'left' | 'right';

/** Where the threads fade: at the panel's top and bottom, or towards its left. */
type Fade = 'ends' | 'left';

const FADES: Record<
  Fade,
  { x2: number; y2: number; stops: Array<[offset: number, opacity: number]> }
> = {
  ends: {
    x2: 0,
    y2: 900,
    stops: [
      [0.02, 0],
      [0.2, 1],
      [0.6, 1],
      [0.82, 0],
    ],
  },
  left: {
    x2: 1440,
    y2: 0,
    stops: [
      [0.35, 0],
      [0.8, 1],
    ],
  },
};

function thread(side: Side, i: number) {
  const s = i / (THREADS - 1);
  if (side === 'left')
    return `M ${-60 + s * 120} -40 C ${300 + s * 90} ${210 - s * 60}, ${-160 + s * 120} ${560 + s * 40}, ${210 + s * 150} 940`;
  return `M ${1500 - s * 120} -40 C ${1140 - s * 90} ${260 + s * 40}, ${1600 - s * 120} ${520 - s * 50}, ${1230 - s * 150} 940`;
}

export function SilkLines({
  className = '',
  sides = ['left', 'right'],
  fade,
}: {
  className?: string;
  sides?: Side[];
  fade: Fade;
}) {
  const { x2, y2, stops } = FADES[fade];
  return (
    <div className={`silk ${className}`} aria-hidden="true">
      {sides.map((side) => {
        const id = `silk-${fade}-${side}`;
        return (
          <svg
            key={side}
            className={`silk-bundle silk-${side}`}
            viewBox={side === 'left' ? '0 0 480 900' : '960 0 480 900'}
            preserveAspectRatio="none"
            focusable="false"
          >
            <linearGradient
              id={id}
              gradientUnits="userSpaceOnUse"
              x1={0}
              y1={0}
              x2={x2}
              y2={y2}
            >
              {stops.map(([offset, opacity]) => (
                <stop
                  key={offset}
                  offset={offset}
                  stopColor="currentColor"
                  stopOpacity={opacity}
                />
              ))}
            </linearGradient>
            <g stroke={`url(#${id})`}>
              {Array.from({ length: THREADS }, (_, i) => (
                <path
                  key={i}
                  d={thread(side, i)}
                  pathLength={1}
                  style={
                    {
                      '--i': i,
                      opacity: 0.12 + 0.4 * Math.sin((Math.PI * i) / THREADS),
                    } as CSSProperties
                  }
                />
              ))}
            </g>
          </svg>
        );
      })}
    </div>
  );
}
