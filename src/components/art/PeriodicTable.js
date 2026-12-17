// The outline of the periodic table, drawn faintly, with a few "elements" of my own lit up.
// cells: [{ key, row, col, symbol, color }] (row 1-7, col 1-18).

const CELL = 18;
const GAP = 3;
const STEP = CELL + GAP;

// Which columns exist in each of the 7 periods, plus the two f-block rows below.
const mainRows = [
  [1, 18],
  [1, 2, 13, 14, 15, 16, 17, 18],
  [1, 2, 13, 14, 15, 16, 17, 18],
  Array.from({ length: 18 }, (_, i) => i + 1),
  Array.from({ length: 18 }, (_, i) => i + 1),
  Array.from({ length: 18 }, (_, i) => i + 1),
  Array.from({ length: 18 }, (_, i) => i + 1),
];
const fRows = [0, 1].map(() => Array.from({ length: 15 }, (_, i) => i + 3));

const PeriodicTable = ({ cells, active, onActive }) => {
  const lit = Object.fromEntries(cells.map((c) => [`${c.row}-${c.col}`, c]));
  const width = 18 * STEP - GAP;
  const height = 7 * STEP + 10 + 2 * STEP - GAP;

  const cell = (row, col, x, y) => {
    const c = lit[`${row}-${col}`];
    if (!c) return <rect key={`${row}-${col}-${x}`} x={x} y={y} width={CELL} height={CELL} rx="2.5" className="pt-cell" />;
    return (
      <g
        key={c.key}
        className={`pt-lit${active === c.key ? ' is-active' : ''}`}
        style={{ '--c': c.color }}
        onMouseEnter={() => onActive(c.key)}
        onMouseLeave={() => onActive(null)}
      >
        <rect x={x - 1} y={y - 1} width={CELL + 2} height={CELL + 2} rx="3" />
        <text x={x + CELL / 2} y={y + CELL / 2 + 3.6} textAnchor="middle">
          {c.symbol}
        </text>
      </g>
    );
  };

  return (
    <svg className="ptable-map" viewBox={`-2 -2 ${width + 4} ${height + 4}`} role="img" aria-hidden="true">
      {mainRows.map((cols, r) => cols.map((col) => cell(r + 1, col, (col - 1) * STEP, r * STEP)))}
      {fRows.map((cols, r) => cols.map((col) => cell(8 + r, col, (col - 1) * STEP, 7 * STEP + 10 + r * STEP)))}
    </svg>
  );
};

export default PeriodicTable;
