// Places the graph in a w × h box.
// Wide screens: disciplines on an ellipse, each concept near the centre of the disciplines it links,
// then a few hundred relaxation steps so concept labels do not overlap.
// Narrow screens (sizes.rows): disciplines in a top and a bottom row, concepts in a column between.

export function computeLayout(disciplines, concepts, w, h, sizes) {
  const { discR, conceptH, fontSize, padX, padY } = sizes;
  const cx = w / 2;
  const cy = h / 2;
  const rx = w / 2 - padX;
  const ry = h / 2 - padY;
  const pos = {};

  disciplines.forEach((d, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / disciplines.length;
    pos[d.id] = { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) };
  });

  const nodes = concepts.map((c, i) => {
    const pts = c.links.map((l) => pos[l]);
    const mx = pts.reduce((s, p) => s + p.x, 0) / pts.length;
    const my = pts.reduce((s, p) => s + p.y, 0) / pts.length;
    // Spread a little away from the centre so concepts do not all start on top of each other.
    // Spread outwards from the centre, but stay well inside the ring of disciplines.
    let u = ((mx - cx) / rx) * 1.7;
    let v = ((my - cy) / ry) * 1.7;
    const rho = Math.hypot(u, v);
    const cap = sizes.cap || 0.58;
    if (rho > cap) {
      u = (u / rho) * cap;
      v = (v / rho) * cap;
    }
    const tx = cx + u * rx;
    const ty = cy + v * ry;
    const jitter = (i / concepts.length) * 2 * Math.PI;
    return {
      id: c.id,
      x: tx + Math.cos(jitter) * 6,
      y: ty + Math.sin(jitter) * 6,
      tx,
      ty,
      w: c.labelLength * fontSize * 0.56 + 26,
      h: conceptH,
    };
  });

  const gap = 8;
  const minX = 8;
  const maxX = w - 8;

  // Narrow screens: no room for a ring. Disciplines go in a top row and a bottom row,
  // concepts in a column between them, ordered by whether they lean to the top or bottom row.
  if (sizes.rows) {
    const [topIds, bottomIds] = sizes.rows;
    const step = conceptH + 6;
    const topY = discR + 6;
    const conceptTop = topY + discR + 52;
    const bottomY = conceptTop + (concepts.length - 1) * step + conceptH / 2 + discR + 26;
    const place = (ids, y, stagger) =>
      ids.forEach((id, i) => {
        const slot = w / ids.length;
        pos[id] = { x: slot * (i + 0.5), y: y + (stagger && i % 2 ? 22 : 0) };
      });
    place(topIds, topY, false);
    place(bottomIds, bottomY, true);

    const lean = (n) => {
      const c = concepts.find((cc) => cc.id === n.id);
      const ys = c.links.map((l) => (topIds.includes(l) ? 0 : 1));
      const xs = c.links.map((l) => pos[l].x);
      return {
        y: ys.reduce((s, v) => s + v, 0) / ys.length,
        x: xs.reduce((s, v) => s + v, 0) / xs.length,
      };
    };
    const order = nodes.map((n) => ({ n, l: lean(n) })).sort((a, b) => a.l.y - b.l.y || a.l.x - b.l.x);
    order.forEach(({ n, l }, i) => {
      n.y = conceptTop + i * step;
      n.x = cx + (l.x - cx) * 0.4;
      n.x = Math.min(maxX - n.w / 2, Math.max(minX + n.w / 2, n.x));
      pos[n.id] = { x: n.x, y: n.y, w: n.w, h: n.h };
    });
    pos.height = bottomY + 22 + discR + 34;
    return pos;
  }

  const steps = 600;
  for (let iter = 0; iter < steps; iter++) {
    // Gentle pull back to the target (weaker over time, so collisions win at the end).
    const k = 0.03 * Math.max(0, 1 - iter / (steps * 0.7));
    nodes.forEach((n) => {
      n.x += (n.tx - n.x) * k;
      n.y += (n.ty - n.y) * k;
    });
    // Concept vs concept: push apart along the axis with the smaller overlap.
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const ox = (a.w + b.w) / 2 + gap - Math.abs(dx);
        const oy = (a.h + b.h) / 2 + gap - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          if (ox < oy * (sizes.axisBias || 1.6)) {
            const s = (dx >= 0 ? 1 : -1) * ox * 0.5;
            a.x -= s;
            b.x += s;
          } else {
            const s = (dy >= 0 ? 1 : -1) * oy * 0.5;
            a.y -= s;
            b.y += s;
          }
        }
      }
    }
    // Concept vs discipline (circle + label below it).
    nodes.forEach((n) => {
      disciplines.forEach((d) => {
        const p = pos[d.id];
        const boxW = Math.max(discR * 2, d.labelW || 0) + 16;
        const boxTop = p.y - discR - gap;
        const boxBottom = p.y + discR + (d.labelH || 40) + gap;
        const dx = n.x - p.x;
        const ox = (n.w + boxW) / 2 - Math.abs(dx);
        const oyTop = n.y + n.h / 2 - boxTop;
        const oyBottom = boxBottom - (n.y - n.h / 2);
        if (ox > 0 && oyTop > 0 && oyBottom > 0) {
          const oy = Math.min(oyTop, oyBottom);
          if (ox < oy) n.x += (dx >= 0 ? 1 : -1) * ox;
          else n.y += n.y > p.y ? oyBottom : -oyTop;
        }
      });
    });
    // Stay in the box.
    nodes.forEach((n) => {
      n.x = Math.min(maxX - n.w / 2, Math.max(minX + n.w / 2, n.x));
      n.y = Math.min(h - n.h, Math.max(n.h, n.y));
    });
  }

  nodes.forEach((n) => {
    pos[n.id] = { x: n.x, y: n.y, w: n.w, h: n.h };
  });
  return pos;
}
