import { useEffect, useRef } from 'react';

// The Earth, slowly turning: dots on land, a dark ocean and a thin atmosphere glow.
// Continents are rough outlines (longitude, latitude), enough to recognise them at this size.
const continents = [
  // North America
  [[-168, 66], [-162, 70], [-140, 70], [-125, 70], [-95, 72], [-80, 73], [-62, 66], [-55, 52], [-66, 45], [-70, 42],
   [-76, 35], [-81, 31], [-80, 25], [-82, 28], [-84, 30], [-90, 29], [-97, 26], [-97, 22], [-92, 18], [-87, 21],
   [-88, 15], [-83, 9], [-78, 8], [-80, 7], [-86, 12], [-92, 14], [-105, 20], [-110, 23], [-112, 31], [-117, 32],
   [-124, 40], [-125, 48], [-133, 56], [-150, 60], [-158, 57], [-165, 60]],
  // Greenland
  [[-55, 60], [-45, 60], [-20, 70], [-18, 80], [-40, 83], [-65, 80], [-72, 77], [-55, 70]],
  // South America
  [[-80, 8], [-72, 12], [-62, 10], [-50, 0], [-35, -6], [-38, -13], [-41, -22], [-48, -27], [-53, -34], [-58, -38],
   [-65, -42], [-68, -50], [-70, -55], [-74, -50], [-73, -40], [-71, -30], [-70, -18], [-76, -14], [-81, -5], [-80, 0],
   [-77, 4]],
  // Eurasia
  [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [2, 51], [8, 54], [10, 58], [5, 62], [15, 69], [28, 71], [40, 67], [60, 70],
   [80, 73], [105, 78], [140, 72], [160, 70], [180, 68], [180, 62], [163, 60], [155, 58], [140, 54], [142, 46],
   [135, 43], [130, 42], [127, 38], [122, 40], [121, 31], [117, 24], [108, 21], [106, 10], [100, 13], [103, 1], [98, 8],
   [94, 16], [90, 22], [80, 15], [77, 8], [73, 20], [67, 25], [57, 25], [56, 27], [50, 30], [48, 30], [55, 23], [59, 22],
   [52, 16], [43, 13], [39, 20], [35, 28], [33, 31], [36, 36], [27, 37], [26, 40], [24, 38], [20, 40], [16, 38],
   [12, 44], [13, 46], [9, 44], [3, 43], [-1, 37], [-6, 36]],
  // Africa
  [[-17, 21], [-16, 28], [-9, 32], [-5, 36], [10, 37], [11, 33], [20, 31], [32, 31], [34, 28], [39, 18], [43, 12],
   [51, 12], [50, 2], [40, -5], [40, -15], [35, -25], [32, -29], [27, -34], [20, -35], [18, -30], [12, -18], [13, -8],
   [9, -1], [10, 4], [4, 6], [-5, 5], [-13, 8], [-17, 14]],
  // Australia
  [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [141, -38],
   [135, -35], [130, -32], [116, -35], [114, -26]],
  // Great Britain, Iceland, Japan, Borneo, Sumatra, Madagascar, New Zealand
  [[-6, 50], [1, 51], [2, 53], [-2, 57], [-5, 59], [-6, 56], [-5, 54], [-3, 54], [-5, 52]],
  [[-24, 64], [-14, 64], [-14, 66], [-22, 66]],
  [[130, 31], [136, 34], [141, 36], [142, 42], [145, 44], [141, 45], [140, 40], [135, 35], [130, 34]],
  [[109, 1], [117, 7], [119, 1], [116, -4], [110, -3]],
  [[95, 5], [106, -6], [104, -5], [98, 2]],
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
  [[172, -34], [178, -38], [174, -42], [167, -46], [170, -42]],
];

const inside = (lon, lat, poly) => {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if ((yi > lat) !== (yj > lat) &&lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};
const isLand = (lon, lat) => lat < -68 || continents.some((p) => inside(lon, lat, p));

const toRad = (d) => (d * Math.PI) / 180;
const toVec = (lon, lat) => {
  const la = toRad(lat);
  const lo = toRad(lon);
  return [Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)];
};

// Dots spread evenly over the sphere, flagged as land or sea.
const dots = [];
for (let lat = -84; lat <= 84; lat += 2.6) {
  const step = 2.6 / Math.max(0.15, Math.cos(toRad(lat)));
  for (let lon = -180; lon < 180; lon += step) {
    dots.push({ v: toVec(lon, lat), land: isLand(lon, lat) });
  }
}

const GlobeArt = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tilt = toRad(-23.4);
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let spin = toRad(-10); // starts with Europe and Africa facing us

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
      const R = Math.min(w, h) / 2 - 16;
      const cx = w / 2;
      const cy = h / 2;
      const cs = Math.cos(spin);
      const ss = Math.sin(spin);
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);

      // Atmosphere glow
      const glow = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.25);
      glow.addColorStop(0, 'rgba(62,224,245,0.28)');
      glow.addColorStop(1, 'rgba(62,224,245,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Ocean, lit from the upper left
      const sea = ctx.createRadialGradient(cx - R * 0.4, cy - R * 0.4, R * 0.1, cx, cy, R);
      sea.addColorStop(0, '#16325a');
      sea.addColorStop(1, '#060d1c');
      ctx.fillStyle = sea;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < dots.length; i++) {
        const [x, y, z] = dots[i].v;
        const x1 = x * cs - z * ss;
        const z1 = x * ss + z * cs;
        const y2 = y * ct - z1 * st;
        const z2 = y * st + z1 * ct;
        if (z2 <= 0) continue;
        const px = cx + x1 * R;
        const py = cy - y2 * R;
        // Light falls from the upper left: brighter there, darker towards the edge
        const light = Math.max(0.15, Math.min(1, 0.35 + 0.65 * z2 - 0.25 * x1 + 0.2 * y2));
        if (dots[i].land) {
          ctx.fillStyle = `rgba(120, 230, 190, ${0.25 + 0.75 * light})`;
          ctx.fillRect(px - 1.1, py - 1.1, 2.2, 2.2);
        } else {
          ctx.fillStyle = `rgba(110, 160, 255, ${0.06 + 0.12 * light})`;
          ctx.fillRect(px - 0.6, py - 0.6, 1.2, 1.2);
        }
      }

      // Thin rim
      ctx.strokeStyle = 'rgba(62,224,245,0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
    };

    let last = 0;
    const step = (now) => {
      const dt = last ? Math.min(50, now - last) : 16;
      last = now;
      spin -= dt * 0.00015; // west to east, one turn in about 40 seconds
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
