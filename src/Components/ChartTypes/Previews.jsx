// Static SVG previews of each chart type, coloured with daisyUI theme tokens.
import PropTypes from "prop-types";

const W = 200;
const H = 120;

const Frame = ({ grid = true, axes = true, children }) => (
  <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-full max-w-[220px]" role="img">
    {grid && [30, 55, 80].map((y) => <line key={y} x1="16" x2="192" y1={y} y2={y} className="stroke-base-content/10" strokeDasharray="3 3" />)}
    {axes && <line x1="16" x2="192" y1="105" y2="105" className="stroke-base-content/30" />}
    {children}
  </svg>
);
Frame.propTypes = { grid: PropTypes.bool, axes: PropTypes.bool, children: PropTypes.node };

// Turn [y, y, ...] into points spread across the plot width
const toPoints = (ys, x0 = 20, x1 = 188) => ys.map((y, i) => [x0 + (i * (x1 - x0)) / (ys.length - 1), y]);
const path = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
const smooth = (pts) =>
  pts.reduce((d, [x, y], i, a) => {
    if (!i) return `M${x},${y}`;
    const [px, py] = a[i - 1];
    const cx = (px + x) / 2;
    return `${d} C${cx},${py} ${cx},${y} ${x},${y}`;
  }, "");
const areaUnder = (d, pts, base = 105) => `${d} L${pts[pts.length - 1][0]},${base} L${pts[0][0]},${base} Z`;

const s1 = toPoints([80, 62, 70, 45, 52, 30, 38]);
const s2 = toPoints([95, 85, 88, 72, 78, 64, 70]);

// Polar helper for pies, radars and gauges
const polar = (cx, cy, r, deg) => [cx + r * Math.cos(((deg - 90) * Math.PI) / 180), cy + r * Math.sin(((deg - 90) * Math.PI) / 180)];
const arc = (cx, cy, r, a0, a1, inner = 0) => {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  if (!inner) return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1} Z`;
  const [ix1, iy1] = polar(cx, cy, inner, a1);
  const [ix0, iy0] = polar(cx, cy, inner, a0);
  return `M${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1} L${ix1},${iy1} A${inner},${inner} 0 ${large} 0 ${ix0},${iy0} Z`;
};
const tones = ["fill-primary", "fill-secondary", "fill-accent", "fill-base-content/30"];
const shares = [[0, 140], [140, 240], [240, 310], [310, 360]];

const bars = [55, 80, 45, 90, 65, 75];
const barX = (i, n = bars.length, w = 18) => 24 + i * ((168 - w) / (n - 1));

const previews = {
  line: () => (
    <Frame>
      <path d={smooth(s1)} className="fill-none stroke-primary" strokeWidth="2.5" />
      <path d={smooth(s2)} className="fill-none stroke-secondary" strokeWidth="2.5" />
    </Frame>
  ),
  area: () => (
    <Frame>
      <path d={areaUnder(smooth(s1), s1)} className="fill-primary/25" />
      <path d={smooth(s1)} className="fill-none stroke-primary" strokeWidth="2" />
    </Frame>
  ),
  streamgraph: () => {
    // Stack the layers around the centre line so the stream swells and narrows
    const layers = [[4, 22, 34, 14, 8, 26, 6], [3, 8, 16, 30, 22, 10, 4], [2, 14, 6, 10, 26, 18, 5], [2, 6, 12, 20, 8, 14, 3]];
    const totals = layers[0].map((_, i) => layers.reduce((sum, l) => sum + l[i], 0));
    let floor = totals.map((t) => 60 - t / 2);
    const paths = layers.map((layer) => {
      const top = toPoints(floor, 16, 184);
      floor = floor.map((y, i) => y + layer[i]);
      const bottom = toPoints(floor, 16, 184).reverse();
      return `${smooth(top)} L${smooth(bottom).slice(1)} Z`;
    });
    return (
      <Frame grid={false} axes={false}>
        {paths.map((d, i) => <path key={i} d={d} className={["fill-primary", "fill-secondary", "fill-accent", "fill-base-content/30"][i]} />)}
      </Frame>
    );
  },
  bar: () => (
    <Frame>
      {bars.map((v, i) => <rect key={i} x={barX(i)} y={105 - v} width="18" height={v} rx="3" className="fill-primary" />)}
    </Frame>
  ),
  lollipop: () => (
    <Frame>
      {bars.map((v, i) => (
        <g key={i}>
          <line x1={barX(i) + 9} x2={barX(i) + 9} y1="105" y2={105 - v} className="stroke-primary" strokeWidth="2" />
          <circle cx={barX(i) + 9} cy={105 - v} r="5" className="fill-primary" />
        </g>
      ))}
    </Frame>
  ),
  dumbbell: () => (
    <Frame grid={false} axes={false}>
      {[[40, 120], [60, 150], [30, 95], [80, 165], [55, 130]].map(([a, b], i) => (
        <g key={i}>
          <line x1={a} x2={b} y1={18 + i * 20} y2={18 + i * 20} className="stroke-base-content/30" strokeWidth="3" />
          <circle cx={a} cy={18 + i * 20} r="5" className="fill-base-content/40" />
          <circle cx={b} cy={18 + i * 20} r="5" className="fill-primary" />
        </g>
      ))}
    </Frame>
  ),
  bullet: () => (
    <Frame grid={false} axes={false}>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${18 + i * 32})`}>
          <rect x="20" y="0" width="170" height="20" className="fill-base-content/10" />
          <rect x="20" y="0" width="120" height="20" className="fill-base-content/15" />
          <rect x="20" y="0" width="80" height="20" className="fill-base-content/20" />
          <rect x="20" y="7" width={[110, 140, 90][i]} height="6" className="fill-primary" />
          <rect x={[130, 125, 150][i]} y="2" width="2.5" height="16" className="fill-base-content" />
        </g>
      ))}
    </Frame>
  ),
  radar: () => {
    const axes = [0, 72, 144, 216, 288];
    const ring = (r) => axes.map((a) => polar(100, 62, r, a));
    const data = [48, 30, 42, 25, 38].map((r, i) => polar(100, 62, r, axes[i]));
    return (
      <Frame grid={false} axes={false}>
        {[18, 34, 50].map((r) => <path key={r} d={`${path(ring(r))} Z`} className="fill-none stroke-base-content/15" />)}
        {ring(50).map(([x, y], i) => <line key={i} x1="100" y1="62" x2={x} y2={y} className="stroke-base-content/15" />)}
        <path d={`${path(data)} Z`} className="fill-primary/30 stroke-primary" strokeWidth="2" />
      </Frame>
    );
  },
  pie: () => (
    <Frame grid={false} axes={false}>
      {shares.map(([a, b], i) => <path key={i} d={arc(100, 60, 48, a, b)} className={`${tones[i]} stroke-base-100`} strokeWidth="2" />)}
    </Frame>
  ),
  doughnut: () => (
    <Frame grid={false} axes={false}>
      {shares.map(([a, b], i) => <path key={i} d={arc(100, 60, 48, a, b, 28)} className={`${tones[i]} stroke-base-100`} strokeWidth="2" />)}
      <text x="100" y="60" textAnchor="middle" dominantBaseline="central" className="fill-base-content text-[13px] font-bold">1.2k</text>
    </Frame>
  ),
  "radial-bar": () => (
    <Frame grid={false} axes={false}>
      {[[50, 300], [40, 230], [30, 160]].map(([r, end], i) => (
        <g key={r}>
          <circle cx="100" cy="60" r={r} className="fill-none stroke-base-content/10" strokeWidth="7" />
          <path d={(() => { const [x0, y0] = polar(100, 60, r, 0); const [x1, y1] = polar(100, 60, r, end); return `M${x0},${y0} A${r},${r} 0 ${end > 180 ? 1 : 0} 1 ${x1},${y1}`; })()} className={`fill-none ${["stroke-primary", "stroke-secondary", "stroke-accent"][i]}`} strokeWidth="7" strokeLinecap="round" />
        </g>
      ))}
    </Frame>
  ),
  treemap: () => (
    <Frame grid={false} axes={false}>
      {[[16, 10, 90, 100, "fill-primary"], [108, 10, 76, 56, "fill-secondary"], [108, 68, 40, 42, "fill-accent"], [150, 68, 34, 42, "fill-primary/50"]].map(([x, y, w, h, c], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="3" className={`${c} stroke-base-100`} strokeWidth="2" />
      ))}
      <rect x="22" y="16" width="30" height="5" rx="2" className="fill-primary-content/70" />
    </Frame>
  ),
  sunburst: () => (
    <Frame grid={false} axes={false}>
      {shares.map(([a, b], i) => <path key={i} d={arc(100, 60, 30, a, b, 12)} className={`${tones[i]} stroke-base-100`} strokeWidth="2" />)}
      {[[0, 80], [80, 140], [140, 200], [200, 240], [240, 290], [290, 310], [310, 360]].map(([a, b], i) => (
        <path key={i} d={arc(100, 60, 50, a, b, 32)} className={`${tones[[0, 0, 1, 1, 2, 2, 3][i]]} opacity-60 stroke-base-100`} strokeWidth="2" />
      ))}
    </Frame>
  ),
  dendrogram: () => {
    // Each merge joins two nodes at a height; leaves sit on the baseline
    const leafX = [24, 44, 64, 84, 116, 136, 156, 176];
    const nodes = leafX.map((x) => [x, 105]);
    const merges = [[0, 1, 82], [2, 3, 88], [4, 5, 76], [6, 7, 90], [8, 9, 58], [10, 11, 50], [12, 13, 20]];
    const links = merges.map(([a, b, h]) => {
      const [x1, y1] = nodes[a];
      const [x2, y2] = nodes[b];
      nodes.push([(x1 + x2) / 2, h]);
      return `M${x1},${y1} V${h} H${x2} V${y2}`;
    });
    return (
      <Frame grid={false}>
        {links.map((d, i) => (
          <path key={i} d={d} className={`fill-none ${i === 6 ? "stroke-base-content/50" : i % 2 || i === 5 ? "stroke-secondary" : "stroke-primary"}`} strokeWidth="2" />
        ))}
      </Frame>
    );
  },
  "circle-packing": () => (
    <Frame grid={false} axes={false}>
      <circle cx="100" cy="60" r="54" className="fill-primary/15 stroke-primary/40" />
      <circle cx="76" cy="58" r="27" className="fill-primary/25" />
      <circle cx="128" cy="60" r="24" className="fill-secondary/25" />
      <circle cx="100" cy="100" r="11" className="fill-accent/40" />
      <circle cx="102" cy="22" r="10" className="fill-accent/40" />
      {[[66, 48, 12, "fill-primary"], [88, 50, 8, "fill-primary/70"], [70, 72, 9, "fill-primary/60"], [90, 70, 6, "fill-primary/40"],
        [124, 48, 11, "fill-secondary"], [140, 66, 9, "fill-secondary/70"], [120, 70, 8, "fill-secondary/50"]].map(([cx, cy, r, c], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} className={c} />
      ))}
    </Frame>
  ),
  waffle: () => (
    <Frame grid={false} axes={false}>
      {Array.from({ length: 100 }, (_, i) => (
        <rect key={i} x={50 + (i % 10) * 10.5} y={7 + Math.floor(i / 10) * 10.6} width="8.5" height="8.5" rx="1.5" className={i < 46 ? "fill-primary" : i < 72 ? "fill-secondary" : "fill-base-content/15"} />
      ))}
    </Frame>
  ),
  histogram: () => (
    <Frame>
      {[10, 25, 45, 70, 85, 75, 50, 30, 15, 6].map((v, i) => <rect key={i} x={20 + i * 17} y={105 - v} width="17" height={v} className="fill-primary stroke-base-100" />)}
    </Frame>
  ),
  "box-plot": () => (
    <Frame>
      {[[30, 45, 58, 70, 90], [20, 38, 50, 62, 80], [40, 55, 66, 78, 96]].map(([lo, q1, med, q3, hi], i) => {
        const x = 45 + i * 55;
        const y = (v) => 110 - v;
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={y(hi)} y2={y(lo)} className="stroke-base-content/50" />
            <line x1={x - 8} x2={x + 8} y1={y(hi)} y2={y(hi)} className="stroke-base-content/50" />
            <line x1={x - 8} x2={x + 8} y1={y(lo)} y2={y(lo)} className="stroke-base-content/50" />
            <rect x={x - 14} y={y(q3)} width="28" height={q3 - q1} rx="2" className="fill-primary/30 stroke-primary" />
            <line x1={x - 14} x2={x + 14} y1={y(med)} y2={y(med)} className="stroke-primary" strokeWidth="2.5" />
          </g>
        );
      })}
      <circle cx="155" cy="8" r="2.5" className="fill-base-content/50" />
    </Frame>
  ),
  "dot-plot": () => (
    <Frame grid={false}>
      {[2, 4, 6, 7, 5, 3, 1].map((n, col) => Array.from({ length: n }, (_, k) => (
        <circle key={`${col}-${k}`} cx={40 + col * 20} cy={97 - k * 12} r="5" className="fill-primary" />
      )))}
    </Frame>
  ),
  scatter: () => (
    <Frame>
      {[[30, 88], [42, 80], [55, 76], [60, 66], [72, 70], [85, 58], [96, 55], [110, 48], [122, 50], [135, 38], [150, 34], [165, 25], [80, 82], [140, 60]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4" className={i % 3 ? "fill-primary" : "fill-secondary"} />
      ))}
    </Frame>
  ),
  bubble: () => (
    <Frame>
      {[[40, 80, 8], [70, 60, 14], [105, 72, 10], [130, 42, 18], [165, 55, 9], [90, 35, 6]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} className={`${["fill-primary/60", "fill-secondary/60", "fill-accent/60"][i % 3]}`} />
      ))}
    </Frame>
  ),
  heatmap: () => (
    <Frame grid={false} axes={false}>
      {Array.from({ length: 7 * 12 }, (_, i) => {
        const v = (Math.sin(i * 1.7) + Math.cos(i * 0.6) + 2) / 4;
        return <rect key={i} x={20 + (i % 12) * 14} y={12 + Math.floor(i / 12) * 14} width="12" height="12" rx="2" className="fill-primary" opacity={0.12 + v * 0.88} />;
      })}
    </Frame>
  ),
  funnel: () => (
    <Frame grid={false} axes={false}>
      {[170, 130, 92, 58].map((w, i) => {
        const next = [130, 92, 58, 36][i];
        const y = 10 + i * 26;
        return <path key={i} d={`M${100 - w / 2},${y} L${100 + w / 2},${y} L${100 + next / 2},${y + 24} L${100 - next / 2},${y + 24} Z`} className="fill-primary" opacity={1 - i * 0.2} />;
      })}
    </Frame>
  ),
  sankey: () => (
    <Frame grid={false} axes={false}>
      <rect x="18" y="12" width="10" height="50" className="fill-primary" />
      <rect x="18" y="68" width="10" height="40" className="fill-secondary" />
      <rect x="172" y="10" width="10" height="34" className="fill-accent" />
      <rect x="172" y="50" width="10" height="28" className="fill-primary/60" />
      <rect x="172" y="84" width="10" height="28" className="fill-secondary/60" />
      <path d="M28,12 C100,12 100,10 172,10 L172,44 C100,44 100,46 28,46 Z" className="fill-primary/30" />
      <path d="M28,46 C100,46 100,50 172,50 L172,62 C100,62 100,62 28,62 Z" className="fill-primary/20" />
      <path d="M28,68 C100,68 100,62 172,62 L172,78 C100,78 100,84 28,84 Z" className="fill-secondary/25" />
      <path d="M28,84 C100,84 100,84 172,84 L172,112 C100,112 100,108 28,108 Z" className="fill-secondary/35" />
    </Frame>
  ),
  waterfall: () => {
    // Running total: start 50, +20, +15, -18, +12, total 79 (1 unit = 1px)
    const steps = [[0, 50, "fill-primary"], [50, 70, "fill-success"], [70, 85, "fill-success"], [67, 85, "fill-error"], [67, 79, "fill-success"], [0, 79, "fill-primary"]];
    return (
      <Frame>
        {steps.map(([from, to, c], i) => (
          <g key={i}>
            <rect x={barX(i)} y={105 - to} width="18" height={to - from} rx="2" className={c} />
            {i < steps.length - 1 && (
              <line x1={barX(i) + 18} x2={barX(i + 1)} y1={105 - [50, 70, 85, 67, 79][i]} y2={105 - [50, 70, 85, 67, 79][i]} className="stroke-base-content/30" strokeDasharray="2 2" />
            )}
          </g>
        ))}
      </Frame>
    );
  },
  gantt: () => (
    <Frame grid={false} axes={false}>
      {[48, 96, 144].map((x) => <line key={x} x1={x} x2={x} y1="6" y2="114" className="stroke-base-content/10" />)}
      {[[20, 60], [50, 50], [80, 70], [110, 40], [130, 55]].map(([x, w], i) => (
        <rect key={i} x={x} y={12 + i * 20} width={w} height="12" rx="6" className={["fill-primary", "fill-secondary", "fill-accent", "fill-primary/60", "fill-secondary/60"][i]} />
      ))}
    </Frame>
  ),
  candlestick: () => (
    <Frame>
      {[[70, 50, 80, 40, true], [50, 60, 68, 42, false], [60, 40, 66, 30, true], [40, 48, 56, 34, false], [48, 28, 52, 20, true], [28, 34, 44, 22, false], [34, 18, 38, 12, true]].map(([o, c, lo, hi, up], i) => {
        const x = 30 + i * 23;
        return (
          <g key={i}>
            <line x1={x} x2={x} y1={hi + 20} y2={lo + 20} className={up ? "stroke-success" : "stroke-error"} strokeWidth="1.5" />
            <rect x={x - 6} y={Math.min(o, c) + 20} width="12" height={Math.max(Math.abs(o - c), 2)} className={up ? "fill-success" : "fill-error"} />
          </g>
        );
      })}
    </Frame>
  ),
  gauge: () => {
    const [x0, y0] = polar(100, 85, 60, -90);
    const [x1, y1] = polar(100, 85, 60, 90);
    const [xv, yv] = polar(100, 85, 60, -90 + 180 * 0.72);
    return (
      <Frame grid={false} axes={false}>
        <path d={`M${x0},${y0} A60,60 0 0 1 ${x1},${y1}`} className="fill-none stroke-base-content/10" strokeWidth="12" strokeLinecap="round" />
        <path d={`M${x0},${y0} A60,60 0 0 1 ${xv},${yv}`} className="fill-none stroke-primary" strokeWidth="12" strokeLinecap="round" />
        <text x="100" y="82" textAnchor="middle" className="fill-base-content text-[20px] font-bold">72%</text>
        <text x="100" y="97" textAnchor="middle" className="fill-base-content/60 text-[8px]">Uptime</text>
      </Frame>
    );
  },
};

const ChartPreview = ({ slug }) => {
  const Preview = previews[slug];
  return Preview ? <Preview /> : null;
};

ChartPreview.propTypes = { slug: PropTypes.string.isRequired };

export default ChartPreview;
