import { useEffect, useRef, useState } from 'react';

// A line-art athlete doing pull-ups on a bar, with a rep counter.
// The hands stay on the bar; the elbows are placed by simple two-bone inverse kinematics.
const BAR_Y = 16;
const HANDS = [46, 74];
const SHOULDER_HALF = 9;
const UPPER = 17;
const FORE = 17;
const LOW = 50; // shoulders when hanging, arms straight
const HIGH = 24; // shoulders at the top, chin over the bar
const CYCLE = 2600; // ms per rep

const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

// Shoulder height over one rep: pull up, hold, lower slowly, short dead hang.
const heightAt = (phase) => {
  if (phase < 0.32) return LOW + (HIGH - LOW) * ease(phase / 0.32);
  if (phase < 0.45) return HIGH;
  if (phase < 0.88) return HIGH + (LOW - HIGH) * ease((phase - 0.45) / 0.43);
  return LOW;
};

const elbow = (hand, shoulder, side) => {
  const dx = shoulder[0] - hand[0];
  const dy = shoulder[1] - hand[1];
  const d = Math.min(Math.hypot(dx, dy), UPPER + FORE - 0.01);
  const a = (FORE * FORE - UPPER * UPPER + d * d) / (2 * d);
  const hgt = Math.sqrt(Math.max(0, FORE * FORE - a * a));
  const mx = hand[0] + (a * dx) / d;
  const my = hand[1] + (a * dy) / d;
  // Elbows bend outwards, away from the body
  let px = -dy / d;
  let py = dx / d;
  if (px * side < 0) {
    px = -px;
    py = -py;
  }
  return [mx + px * hgt, my + py * hgt];
};

const pose = (sy) => {
  const shoulders = [
    [60 - SHOULDER_HALF, sy],
    [60 + SHOULDER_HALF, sy],
  ];
  const hands = HANDS.map((x) => [x, BAR_Y]);
  const elbows = [elbow(hands[0], shoulders[0], -1), elbow(hands[1], shoulders[1], 1)];
  const lift = (LOW - sy) / (LOW - HIGH); // 0 hanging, 1 at the top
  const hip = [60, sy + 30];
  const knee = [60 + 4 * lift, hip[1] + 18 - 2 * lift];
  const foot = [60 - 2 + 6 * lift, knee[1] + 17 - 3 * lift];
  return { shoulders, hands, elbows, hip, knee, foot, head: [60, sy - 10] };
};

const line = (a, b) => `M${a[0].toFixed(2)} ${a[1].toFixed(2)} L${b[0].toFixed(2)} ${b[1].toFixed(2)}`;

const PullUpArt = () => {
  const ref = useRef(null);
  const [y, setY] = useState((LOW + HIGH) / 2);
  const [reps, setReps] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    let running = false;
    let start = 0;
    let lastRep = -1;
    const step = (now) => {
      if (!start) start = now;
      const t = (now - start) / CYCLE;
      setY(heightAt(t % 1));
      const rep = Math.floor(t + 0.6); // counts when the chin passes the bar
      if (rep !== lastRep) {
        lastRep = rep;
        setReps(rep);
      }
      if (running) raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true;
        start = 0;
        lastRep = -1;
        raf = requestAnimationFrame(step);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(el);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const p = pose(y);
  const body = [
    line(p.hands[0], p.elbows[0]),
    line(p.elbows[0], p.shoulders[0]),
    line(p.hands[1], p.elbows[1]),
    line(p.elbows[1], p.shoulders[1]),
    line(p.shoulders[0], p.shoulders[1]),
    line([60, y], p.hip),
    line(p.hip, p.knee),
    line(p.knee, p.foot),
  ].join(' ');

  return (
    <div className="art art-pullup" aria-hidden="true" ref={ref}>
      <div className="pullup-reps">
        <strong>{String(reps).padStart(2, '0')}</strong>
        <span>reps</span>
      </div>
      <svg viewBox="0 0 120 120">
        <line className="pullup-bar" x1="22" y1={BAR_Y} x2="98" y2={BAR_Y} />
        <line className="pullup-post" x1="24" y1={BAR_Y} x2="24" y2="118" />
        <line className="pullup-post" x1="96" y1={BAR_Y} x2="96" y2="118" />
        <path className="pullup-body" d={body} />
        <circle className="pullup-head" cx={p.head[0]} cy={p.head[1]} r="6.5" />
      </svg>
    </div>
  );
};

export default PullUpArt;
