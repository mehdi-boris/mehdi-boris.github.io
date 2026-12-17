import { useEffect, useRef } from 'react';

// A slowly rotating globe made of dots, with glowing routes from Lausanne to places I have been.
const toRad = (d) => (d * Math.PI) / 180;
const home = { name: 'Lausanne', lat: 46.52, lon: 6.63 };
const places = [
  { name: 'Toronto', lat: 43.65, lon: -79.38 },
  { name: 'Tokyo', lat: 35.68, lon: 139.69 },
  { name: 'Capri', lat: 40.55, lon: 14.24 },
];

const toVec = ({ lat, lon }) => {
  const la = toRad(lat);
  const lo = toRad(lon);
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
};

// Points along the great circle from a to b (unit vectors), lifted a little above the surface.
const arc = (a, b, n = 60) => {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const om = Math.acos(dot);
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const s1 = Math.sin((1 - t) * om) / Math.sin(om);
    const s2 = Math.sin(t * om) / Math.sin(om);
    const lift = 1 + 0.18 * Math.sin(Math.PI * t) * Math.min(1, om);
    pts.push([(s1 * a[0] + s2 * b[0]) * lift, (s1 * a[1] + s2 * b[1]) * lift, (s1 * a[2] + s2 * b[2]) * lift]);
  }
  return pts;
};

const GlobeArt = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let spin = toRad(-30);
    let time = 0;

    // Dots spread evenly over the sphere.
    const dots = [];
    for (let lat = -80; lat <= 80; lat += 8) {
      const step = 8 / Math.max(0.2, Math.cos(toRad(lat)));
      for (let lon = -180; lon < 180; lon += step) dots.push(toVec({ lat, lon }));
    }
    const homeV = toVec(home);
    const routes = places.map((p) => ({ v: toVec(p), name: p.name, pts: arc(homeV, toVec(p)) }));
    const tilt = toRad(-18);

    const project = ([x, y, z], R, cx, cy) => {
      // Spin around the vertical axis, then tilt towards the viewer.
      const x1 = x * Math.cos(spin) - z * Math.sin(spin);
      const z1 = x * Math.sin(spin) + z * Math.cos(spin);
      const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt);
      const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt);
      return { x: cx + x1 * R, y: cy - y2 * R, z: z2 };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) / 2 - 14;
      const cx = w / 2;
      const cy = h / 2;

      // Faint outline and glow.
      const g = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * 1.15);
      g.addColorStop(0, 'rgba(62,224,245,0.08)');
      g.addColorStop(1, 'rgba(62,224,245,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.15, 0, Math.PI * 2);
      ctx.fill();

      dots.forEach((d) => {
        const p = project(d, R, cx, cy);
        if (p.z <= 0) return;
        ctx.fillStyle = `rgba(170, 200, 255, ${0.2 + 0.6 * p.z})`;
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
      });

      routes.forEach((r, i) => {
        // Faint full route, then a bright pulse travelling along it.
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = 'rgba(139,123,255,0.35)';
        ctx.beginPath();
        let started = false;
        r.pts.forEach((pt) => {
          const p = project(pt, R, cx, cy);
          if (p.z < -0.05) {
            started = false;
            return;
          }
          if (!started) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
          started = true;
        });
        ctx.stroke();

        const phase = ((time / 2600 + i / routes.length) % 1) * 1.3;
        const head = Math.min(1, phase);
        const tail = Math.max(0, phase - 0.3);
        const from = Math.floor(tail * (r.pts.length - 1));
        const to = Math.floor(head * (r.pts.length - 1));
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#3ee0f5';
        ctx.beginPath();
        started = false;
        for (let k = from; k <= to; k++) {
          const p = project(r.pts[k], R, cx, cy);
          if (p.z < -0.05) {
            started = false;
            continue;
          }
          if (!started) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
          started = true;
        }
        ctx.stroke();
      });

      const city = (v, name, color) => {
        const p = project(v, R, cx, cy);
        if (p.z <= 0) return;
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.25;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = '600 10px Inter, sans-serif';
        ctx.fillStyle = `rgba(238,240,244,${0.4 + 0.6 * p.z})`;
        ctx.fillText(name, p.x + 7, p.y + 3);
      };
      city(homeV, home.name, '#fbbf24');
      routes.forEach((r) => city(r.v, r.name, '#3ee0f5'));
    };

    let last = 0;
    const step = (now) => {
      const dt = last ? Math.min(50, now - last) : 16;
      last = now;
      spin += dt * 0.00012;
      time += dt;
      draw();
      if (running) raf = requestAnimationFrame(step);
    };

    resize();
    draw();
    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && !reduced;
      if (visible && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(step);
      } else if (!visible && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div className="art art-globe" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
};

export default GlobeArt;
