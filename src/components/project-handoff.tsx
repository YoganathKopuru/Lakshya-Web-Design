'use client';

import { useEffect, useRef, useState } from 'react';
import { Database, FileCheck2 } from 'lucide-react';
import styles from './project-handoff.module.css';

/**
 * One handoff, redrawn: a finished run leaves the line, is recorded, and
 * reaches stock and planning in the ERP. It illustrates the kind of
 * connection the manufacturing project is about. It is not a client screen
 * and holds no client data, and the page says so.
 *
 * All three stations are always readable. The steps only move the emphasis
 * (and the record travelling between them): on their own while the diagram
 * is on screen, or wherever the visitor puts them. Reduced motion shows the
 * whole route lit and still.
 */
const STEPS = ['Run finishes', 'Run is recorded', 'ERP updates'];
const STEP_MS = 3200;

export function ProjectHandoff() {
  const [step, setStep] = useState(0);
  const [chosen, setChosen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [still, setStill] = useState(true);
  const figure = useRef<HTMLElement>(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setStill(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.35 },
    );
    if (figure.current) observer.observe(figure.current);
    return () => observer.disconnect();
  }, []);

  // Plays once through while watched, and again after it has left the
  // screen; choosing a step hands the pace to the visitor.
  useEffect(() => {
    if (!visible) {
      if (!chosen) setStep(0);
      return;
    }
    if (still || chosen || step >= STEPS.length - 1) return;
    const timer = window.setTimeout(() => setStep(step + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [visible, still, chosen, step]);

  const reached = still ? STEPS.length - 1 : step;
  const state = (index: number) =>
    still ? 'done' : index === step ? 'now' : index < step ? 'done' : 'next';

  return (
    <figure
      ref={figure}
      className={styles.figure}
      aria-labelledby="handoff-title"
      data-handoff
    >
      <figcaption className={styles.head}>
        <span className={styles.title} id="handoff-title">
          One handoff, from the line to the plan
        </span>
        <span className={styles.chip}>Illustrative workflow</span>
      </figcaption>

      <ol
        className={styles.route}
        style={{ '--reached': reached } as React.CSSProperties}
      >
        <li className={styles.station} data-state={state(0)}>
          <span className={styles.where}>Shop floor</span>
          <div className={styles.art} aria-hidden="true">
            <svg className={styles.drum} viewBox="0 0 200 112" fill="none">
              {/* A cable drum coming off the line. */}
              <path className={styles.floor} d="M10 100H190" />
              <path className={styles.cable} d="M0 78C34 78 40 54 66 54" />
              <ellipse cx="82" cy="60" rx="13" ry="38" />
              <path d="M82 22H126M82 98H126" />
              <ellipse cx="126" cy="60" rx="13" ry="38" />
              <ellipse cx="126" cy="60" rx="4" ry="10" />
              <path
                className={styles.winding}
                d="M92 34c-7 8-7 44 0 52M100 34c-7 8-7 44 0 52M108 34c-7 8-7 44 0 52M116 34c-7 8-7 44 0 52"
              />
            </svg>
          </div>
          <h3>A run finishes on the line</h3>
          <p>A finished drum of cable is ready to leave its station.</p>
        </li>

        <li className={styles.station} data-state={state(1)}>
          <span className={styles.where}>The handoff</span>
          <div className={styles.art}>
            <div className={styles.record}>
              <span className={styles.recordHead}>
                <FileCheck2 size={14} aria-hidden="true" /> Production entry
              </span>
              <dl>
                <div>
                  <dt>Work order</dt>
                  <dd>Matched</dd>
                </div>
                <div>
                  <dt>Drum</dt>
                  <dd>Identified</dd>
                </div>
                <div>
                  <dt>Length</dt>
                  <dd>Entered</dd>
                </div>
              </dl>
            </div>
          </div>
          <h3>The run is recorded once</h3>
          <p>One entry ties the finished drum to the order it was made for.</p>
        </li>

        <li className={styles.station} data-state={state(2)}>
          <span className={styles.where}>ERP</span>
          <div className={styles.art}>
            <div className={styles.record}>
              <span className={styles.recordHead}>
                <Database size={14} aria-hidden="true" /> Business records
              </span>
              <dl>
                <div>
                  <dt>Stock</dt>
                  <dd>Drum added</dd>
                </div>
                <div>
                  <dt>Planning</dt>
                  <dd>Order updated</dd>
                </div>
                <div>
                  <dt>Source</dt>
                  <dd>Same entry</dd>
                </div>
              </dl>
            </div>
          </div>
          <h3>Stock and planning follow</h3>
          <p>
            The teams after the line work from that record, with no second
            entry.
          </p>
        </li>
      </ol>

      {!still && (
        <div
          className={styles.steps}
          role="group"
          aria-label="Follow the handoff"
        >
          {STEPS.map((label, index) => (
            <button
              type="button"
              key={label}
              aria-pressed={index === step}
              onClick={() => {
                setChosen(true);
                setStep(index);
              }}
            >
              <span aria-hidden="true">0{index + 1}</span>
              {label}
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
