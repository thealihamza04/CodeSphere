// Static SVG previews of each diagram type, coloured with daisyUI theme tokens.
import PropTypes from "prop-types";

const Frame = ({ children }) => (
  <svg viewBox="0 0 200 120" className="w-full h-full max-w-[220px]" role="img">
    {children}
  </svg>
);
Frame.propTypes = { children: PropTypes.node };

const tones = {
  primary: "fill-primary/15 stroke-primary",
  secondary: "fill-secondary/15 stroke-secondary",
  accent: "fill-accent/15 stroke-accent",
  success: "fill-success/15 stroke-success",
  error: "fill-error/15 stroke-error",
  muted: "fill-base-100 stroke-base-content/40",
};

const Box = ({ x, y, w = 40, h = 16, rx = 3, tone = "muted", label }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={rx} className="fill-base-100" />
    <rect x={x} y={y} width={w} height={h} rx={rx} className={tones[tone]} strokeWidth="1.25" />
    {label && <Label x={x + w / 2} y={y + h / 2}>{label}</Label>}
  </g>
);
Box.propTypes = { x: PropTypes.number, y: PropTypes.number, w: PropTypes.number, h: PropTypes.number, rx: PropTypes.number, tone: PropTypes.string, label: PropTypes.string };

const Label = ({ x, y, size = 7, muted = false, anchor = "middle", children }) => (
  <text
    x={x}
    y={y}
    textAnchor={anchor}
    dominantBaseline="central"
    style={{ fontSize: size }}
    className={muted ? "fill-base-content/60" : "fill-base-content font-semibold"}
  >
    {children}
  </text>
);
Label.propTypes = { x: PropTypes.number, y: PropTypes.number, size: PropTypes.number, muted: PropTypes.bool, anchor: PropTypes.string, children: PropTypes.node };

// Placeholder line of text
const Bar = ({ x, y, w = 20, tone = "fill-base-content/25" }) => <rect x={x} y={y} width={w} height="3" rx="1.5" className={tone} />;
Bar.propTypes = { x: PropTypes.number, y: PropTypes.number, w: PropTypes.number, tone: PropTypes.string };

// Polyline through pts with an arrowhead on the last segment
const Arrow = ({ pts, dashed = false, head = true }) => {
  const [x1, y1] = pts[pts.length - 2];
  const [x2, y2] = pts[pts.length - 1];
  const a = Math.atan2(y2 - y1, x2 - x1);
  const tip = (da) => [x2 - 5 * Math.cos(a + da), y2 - 5 * Math.sin(a + da)];
  return (
    <g>
      <polyline
        points={pts.map((p) => p.join(",")).join(" ")}
        className="fill-none stroke-base-content/50"
        strokeWidth="1.25"
        strokeDasharray={dashed ? "3 2" : undefined}
      />
      {head && <path d={`M${x2},${y2} L${tip(0.45)} L${tip(-0.45)} Z`} className="fill-base-content/60" />}
    </g>
  );
};
Arrow.propTypes = { pts: PropTypes.array.isRequired, dashed: PropTypes.bool, head: PropTypes.bool };

const Line = ({ d, dashed = false }) => (
  <path d={d} className="fill-none stroke-base-content/40" strokeWidth="1.25" strokeDasharray={dashed ? "3 2" : undefined} />
);
Line.propTypes = { d: PropTypes.string.isRequired, dashed: PropTypes.bool };

const Cylinder = ({ x, y, w, h, tone = "accent" }) => {
  const e = 4;
  const rx = w / 2;
  return (
    <g className={tones[tone]} strokeWidth="1.25">
      <path d={`M${x},${y + e} A${rx},${e} 0 0 0 ${x + w},${y + e} V${y + h - e} A${rx},${e} 0 0 1 ${x},${y + h - e} Z`} />
      <ellipse cx={x + rx} cy={y + e} rx={rx} ry={e} />
    </g>
  );
};
Cylinder.propTypes = { x: PropTypes.number, y: PropTypes.number, w: PropTypes.number, h: PropTypes.number, tone: PropTypes.string };

// Point on an ellipse, 0deg at the top, clockwise
const onEllipse = (cx, cy, rx, ry, deg) => {
  const t = (deg * Math.PI) / 180;
  return [cx + rx * Math.sin(t), cy - ry * Math.cos(t)];
};

const previews = {
  flowchart: () => (
    <Frame>
      <Box x={80} y={4} w={40} h={14} rx={7} tone="primary" label="Start" />
      <Arrow pts={[[100, 18], [100, 28]]} />
      <Box x={75} y={28} w={50} h={16} />
      <Bar x={88} y={34.5} w={24} />
      <Arrow pts={[[100, 44], [100, 55]]} />
      <polygon points="100,55 122,68 100,81 78,68" className={tones.secondary} strokeWidth="1.25" />
      <Label x={100} y={68}>?</Label>
      <Arrow pts={[[78, 68], [56, 68]]} />
      <Arrow pts={[[122, 68], [144, 68]]} />
      <Label x={67} y={62} size={6} muted>no</Label>
      <Label x={133} y={62} size={6} muted>yes</Label>
      <Box x={20} y={60} w={36} h={16} />
      <Bar x={28} y={66.5} />
      <Box x={144} y={60} w={36} h={16} />
      <Bar x={152} y={66.5} />
      <Arrow pts={[[100, 81], [100, 96]]} />
      <Box x={80} y={96} w={40} h={14} rx={7} tone="primary" label="End" />
    </Frame>
  ),
  swimlane: () => (
    <Frame>
      <rect x="6" y="8" width="188" height="104" rx="4" className="fill-none stroke-base-content/30" />
      <line x1="6" x2="194" y1="42.7" y2="42.7" className="stroke-base-content/30" />
      <line x1="6" x2="194" y1="77.3" y2="77.3" className="stroke-base-content/30" />
      <rect x="6" y="8" width="18" height="104" rx="4" className="fill-base-content/5" />
      {["A", "B", "C"].map((l, i) => <Label key={l} x={15} y={25.3 + i * 34.7} muted>{l}</Label>)}
      <Box x={34} y={18} w={30} h={14} tone="primary" />
      <Box x={74} y={53} w={30} h={14} tone="secondary" />
      <Box x={114} y={88} w={30} h={14} tone="accent" />
      <Box x={154} y={18} w={30} h={14} tone="primary" />
      <Arrow pts={[[64, 25], [69, 25], [69, 60], [74, 60]]} />
      <Arrow pts={[[104, 60], [109, 60], [109, 95], [114, 95]]} />
      <Arrow pts={[[144, 95], [149, 95], [149, 25], [154, 25]]} />
    </Frame>
  ),
  cycle: () => {
    const [cx, cy, rx, ry] = [100, 60, 62, 40];
    const nodes = [0, 90, 180, 270];
    const sample = (a0, a1) => Array.from({ length: 13 }, (_, i) => onEllipse(cx, cy, rx, ry, a0 + ((a1 - a0) * i) / 12));
    return (
      <Frame>
        {nodes.map((a) => <Arrow key={a} pts={sample(a + 22, a + 68)} />)}
        {nodes.map((a, i) => {
          const [x, y] = onEllipse(cx, cy, rx, ry, a);
          return (
            <g key={a}>
              <circle cx={x} cy={y} r="12" className={tones[["primary", "secondary", "accent", "success"][i]]} strokeWidth="1.25" />
              <Label x={x} y={y}>{i + 1}</Label>
            </g>
          );
        })}
      </Frame>
    );
  },
  journey: () => {
    const xs = [32, 78, 124, 170];
    const ys = [52, 38, 82, 46];
    const mood = ["fill-success", "fill-success", "fill-error", "fill-success"];
    return (
      <Frame>
        {[55, 101, 147].map((x) => <line key={x} x1={x} x2={x} y1="8" y2="112" className="stroke-base-content/15" strokeDasharray="3 3" />)}
        {xs.map((x, i) => <Box key={x} x={x - 18} y={8} w={36} h={12} rx={6} tone="primary" />)}
        <path
          d={xs.reduce((d, x, i) => (i ? `${d} C${(xs[i - 1] + x) / 2},${ys[i - 1]} ${(xs[i - 1] + x) / 2},${ys[i]} ${x},${ys[i]}` : `M${x},${ys[0]}`), "")}
          className="fill-none stroke-base-content/40"
          strokeWidth="1.5"
        />
        {xs.map((x, i) => <circle key={x} cx={x} cy={ys[i]} r="5" className={mood[i]} />)}
        {xs.map((x) => (
          <g key={x}>
            <rect x={x - 18} y={94} width="36" height="16" rx="3" className="fill-base-content/5 stroke-base-content/20" />
            <Bar x={x - 12} y={100.5} w={24} />
          </g>
        ))}
      </Frame>
    );
  },
  sequence: () => {
    const xs = [40, 100, 160];
    return (
      <Frame>
        {xs.map((x, i) => (
          <g key={x}>
            <Box x={x - 20} y={4} w={40} h={14} tone={["primary", "secondary", "accent"][i]} label={["User", "API", "DB"][i]} />
            <line x1={x} x2={x} y1="18" y2="114" className="stroke-base-content/30" strokeDasharray="3 2" />
          </g>
        ))}
        <rect x="97" y="34" width="6" height="66" className="fill-secondary/30" />
        <rect x="157" y="52" width="6" height="28" className="fill-accent/30" />
        <Arrow pts={[[40, 36], [97, 36]]} />
        <Arrow pts={[[103, 54], [157, 54]]} />
        <Arrow pts={[[157, 78], [103, 78]]} dashed />
        <Arrow pts={[[97, 98], [40, 98]]} dashed />
        <Bar x={58} y={29} w={22} />
        <Bar x={119} y={47} w={22} />
        <Bar x={119} y={71} w={22} />
        <Bar x={58} y={91} w={22} />
      </Frame>
    );
  },
  class: () => {
    const Cls = ({ x, y, w, tone, rows = [2, 1] }) => {
      const h = 14 + rows[0] * 7 + 4 + rows[1] * 7 + 4;
      const mid = y + 14 + rows[0] * 7 + 4;
      return (
        <g>
          <rect x={x} y={y} width={w} height={h} rx="3" className={tones[tone]} strokeWidth="1.25" />
          <line x1={x} x2={x + w} y1={y + 14} y2={y + 14} className="stroke-base-content/30" />
          <line x1={x} x2={x + w} y1={mid} y2={mid} className="stroke-base-content/30" />
          <Bar x={x + w / 2 - 12} y={y + 5.5} w={24} tone="fill-base-content/50" />
          {Array.from({ length: rows[0] }, (_, i) => <Bar key={i} x={x + 6} y={y + 18 + i * 7} w={w * 0.55} />)}
          {Array.from({ length: rows[1] }, (_, i) => <Bar key={i} x={x + 6} y={mid + 4 + i * 7} w={w * 0.45} />)}
        </g>
      );
    };
    Cls.propTypes = { x: PropTypes.number, y: PropTypes.number, w: PropTypes.number, tone: PropTypes.string, rows: PropTypes.array };
    return (
      <Frame>
        <Cls x={70} y={4} w={60} tone="primary" rows={[2, 2]} />
        <polygon points="100,57 95,64 105,64" className="fill-base-100 stroke-base-content/60" strokeWidth="1.25" />
        <Line d="M100,64 V70 M50,70 H150 M50,70 V78 M150,70 V78" />
        <Cls x={20} y={78} w={60} tone="secondary" rows={[1, 1]} />
        <Cls x={120} y={78} w={60} tone="accent" rows={[1, 1]} />
      </Frame>
    );
  },
  state: () => (
    <Frame>
      <circle cx="16" cy="60" r="5" className="fill-base-content/70" />
      <Arrow pts={[[21, 60], [34, 60]]} />
      <Box x={34} y={51} w={40} h={18} rx={9} tone="primary" label="Idle" />
      <Box x={88} y={18} w={44} h={18} rx={9} tone="secondary" label="Loading" />
      <Box x={146} y={51} w={40} h={18} rx={9} tone="success" label="Done" />
      <Box x={90} y={84} w={40} h={18} rx={9} tone="error" label="Error" />
      <Arrow pts={[[60, 51], [60, 27], [88, 27]]} />
      <Arrow pts={[[132, 27], [166, 27], [166, 51]]} />
      <Arrow pts={[[110, 36], [110, 84]]} />
      <Arrow pts={[[90, 93], [54, 93], [54, 69]]} />
      <circle cx="166" cy="98" r="7" className="fill-none stroke-base-content/70" strokeWidth="1.25" />
      <circle cx="166" cy="98" r="4" className="fill-base-content/70" />
      <Arrow pts={[[166, 69], [166, 91]]} />
    </Frame>
  ),
  "use-case": () => (
    <Frame>
      <g className="fill-none stroke-base-content/70" strokeWidth="1.5">
        <circle cx="22" cy="44" r="6" />
        <path d="M22,50 V72 M12,58 H32 M22,72 L14,86 M22,72 L30,86" />
      </g>
      <rect x="64" y="6" width="130" height="108" rx="6" className="fill-base-content/5 stroke-base-content/30" />
      {[28, 60, 92].map((y, i) => (
        <g key={y}>
          <Line d={`M32,58 L86,${y}`} />
          <ellipse cx="129" cy={y} rx="43" ry="11" className={tones[["primary", "secondary", "accent"][i]]} strokeWidth="1.25" />
          <Bar x={114} y={y - 1.5} w={30} />
        </g>
      ))}
    </Frame>
  ),
  architecture: () => (
    <Frame>
      <Box x={4} y={51} w={34} h={18} tone="primary" label="App" />
      <Arrow pts={[[38, 60], [52, 60]]} />
      <Box x={52} y={51} w={34} h={18} tone="muted" label="LB" />
      <Arrow pts={[[86, 60], [94, 60], [94, 32], [104, 32]]} />
      <Arrow pts={[[86, 60], [94, 60], [94, 88], [104, 88]]} />
      <Box x={104} y={23} w={40} h={18} tone="secondary" label="API" />
      <Box x={104} y={79} w={40} h={18} tone="secondary" label="Worker" />
      <Arrow pts={[[144, 32], [152, 32], [152, 56], [160, 56]]} />
      <Arrow pts={[[144, 88], [152, 88], [152, 64], [160, 64]]} />
      <Cylinder x={160} y={44} w={34} h={32} />
      <Label x={177} y={63}>DB</Label>
    </Frame>
  ),
  layers: () => (
    <Frame>
      {["primary", "secondary", "accent", "muted"].map((tone, i) => {
        const y = 8 + i * 27;
        return (
          <g key={tone}>
            <rect x="12" y={y} width="176" height="23" rx="4" className={tones[tone]} strokeWidth="1.25" />
            <Bar x={20} y={y + 10} w={26} tone="fill-base-content/45" />
            {Array.from({ length: 4 - (i % 2) }, (_, j) => (
              <rect key={j} x={62 + j * 31} y={y + 5} width="26" height="13" rx="2" className="fill-base-100 stroke-base-content/25" />
            ))}
          </g>
        );
      })}
    </Frame>
  ),
  network: () => {
    const nodes = [0, 60, 120, 180, 240, 300].map((a) => onEllipse(100, 60, 72, 42, a));
    return (
      <Frame>
        {nodes.map(([x, y], i) => <Line key={i} d={`M100,60 L${x},${y}`} />)}
        <Line d={`M${nodes[1][0]},${nodes[1][1]} L${nodes[2][0]},${nodes[2][1]}`} dashed />
        {nodes.map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 11} y={y - 8} width="22" height="14" rx="2" className="fill-base-100" />
            <rect x={x - 11} y={y - 8} width="22" height="14" rx="2" className={tones[i % 2 ? "secondary" : "accent"]} strokeWidth="1.25" />
            <line x1={x - 5} x2={x + 5} y1={y + 9} y2={y + 9} className="stroke-base-content/50" strokeWidth="1.5" />
          </g>
        ))}
        <circle cx="100" cy="60" r="12" className="fill-base-100" />
        <circle cx="100" cy="60" r="12" className={tones.primary} strokeWidth="1.25" />
        <path d="M94,60 H106 M100,54 V66" className="stroke-primary" strokeWidth="1.5" />
      </Frame>
    );
  },
  er: () => {
    const Entity = ({ x, y, rows, tone }) => (
      <g>
        <rect x={x} y={y} width="56" height={14 + rows * 8 + 4} rx="3" className={tones[tone]} strokeWidth="1.25" />
        <line x1={x} x2={x + 56} y1={y + 14} y2={y + 14} className="stroke-base-content/30" />
        <Bar x={x + 16} y={y + 5.5} w={24} tone="fill-base-content/50" />
        {Array.from({ length: rows }, (_, i) => (
          <g key={i}>
            <circle cx={x + 8} cy={y + 20.5 + i * 8} r="1.6" className={i ? "fill-base-content/25" : "fill-warning"} />
            <Bar x={x + 13} y={y + 19 + i * 8} w={30 - (i % 2) * 8} />
          </g>
        ))}
      </g>
    );
    Entity.propTypes = { x: PropTypes.number, y: PropTypes.number, rows: PropTypes.number, tone: PropTypes.string };
    return (
      <Frame>
        <Entity x={8} y={14} rows={4} tone="primary" />
        <Entity x={136} y={8} rows={3} tone="secondary" />
        <Entity x={136} y={78} rows={3} tone="accent" />
        <Line d="M64,32 H136 M70,28 V36 M73,28 V36 M128,32 L136,26 M128,32 L136,38" />
        <Line d="M164,50 V78 M160,56 H168 M164,70 L158,78 M164,70 L170,78" />
      </Frame>
    );
  },
  dfd: () => (
    <Frame>
      <Box x={6} y={48} w={36} h={22} tone="muted" label="User" />
      <Arrow pts={[[42, 59], [68, 50]]} />
      <circle cx="84" cy="44" r="16" className={tones.primary} strokeWidth="1.25" />
      <Label x={84} y={44}>1</Label>
      <Arrow pts={[[100, 40], [134, 32]]} />
      <circle cx="150" cy="30" r="16" className={tones.secondary} strokeWidth="1.25" />
      <Label x={150} y={30}>2</Label>
      <Arrow pts={[[90, 59], [104, 88]]} />
      <g className="stroke-base-content/50" strokeWidth="1.25">
        <line x1="96" x2="186" y1="88" y2="88" />
        <line x1="96" x2="186" y1="104" y2="104" />
        <line x1="112" x2="112" y1="88" y2="104" />
      </g>
      <Label x={104} y={96} size={6} muted>D1</Label>
      <Bar x={122} y={94.5} w={36} />
      <Arrow pts={[[166, 88], [158, 45]]} />
      <Arrow pts={[[166, 30], [190, 30], [190, 70]]} dashed />
    </Frame>
  ),
  "mind-map": () => {
    const kids = [[34, 20, "primary"], [28, 60, "primary"], [34, 100, "primary"], [166, 20, "secondary"], [172, 60, "secondary"], [166, 100, "secondary"]];
    return (
      <Frame>
        {kids.map(([x, y], i) => {
          const sx = x < 100 ? 76 : 124;
          return <path key={i} d={`M${sx},60 C${(sx + x) / 2},60 ${(sx + x) / 2},${y} ${x},${y}`} className="fill-none stroke-base-content/40" strokeWidth="1.5" />;
        })}
        {kids.map(([x, y, tone], i) => <Box key={i} x={x - 20} y={y - 7} w={40} h={14} rx={7} tone={tone} />)}
        {kids.map(([x, y], i) => <Bar key={i} x={x - 11} y={y - 1.5} w={22} />)}
        <ellipse cx="100" cy="60" rx="26" ry="14" className="fill-accent stroke-accent" />
        <Bar x={86} y={58.5} w={28} tone="fill-accent-content/70" />
      </Frame>
    );
  },
  spider: () => {
    // Legs at even angles around the centre; the side legs split into smaller detail legs
    const legs = [30, 90, 150, 210, 270, 330].map((deg) => onEllipse(100, 60, 64, 38, deg));
    const subs = [[[162, 60], [[188, 42], [188, 78]]], [[38, 60], [[12, 42], [12, 78]]]];
    const legTones = ["primary", "secondary", "primary", "secondary", "primary", "secondary"];
    return (
      <Frame>
        {subs.map(([[x1, y1], ends]) => ends.map(([x2, y2], j) => <Line key={`${x1}${j}`} d={`M${x1},${y1} L${x2},${y2}`} />))}
        {legs.map(([x, y], i) => <Line key={i} d={`M100,60 L${x},${y}`} />)}
        {subs.map(([, ends]) => ends.map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="4.5" className={tones.muted} strokeWidth="1.25" />))}
        {legs.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="9" className="fill-base-100" />
            <circle cx={x} cy={y} r="9" className={tones[legTones[i]]} strokeWidth="1.25" />
          </g>
        ))}
        <ellipse cx="100" cy="60" rx="22" ry="13" className="fill-accent stroke-accent" />
        <Bar x={89} y={58.5} w={22} tone="fill-accent-content/70" />
      </Frame>
    );
  },
  "concept-map": () => {
    const links = [[[40, 22], [100, 60]], [[100, 60], [160, 22]], [[100, 60], [44, 98]], [[100, 60], [156, 98]], [[160, 22], [156, 98]]];
    return (
      <Frame>
        {links.map(([[x1, y1], [x2, y2]], i) => (
          <g key={i}>
            <Line d={`M${x1},${y1} L${x2},${y2}`} />
            <rect x={(x1 + x2) / 2 - 10} y={(y1 + y2) / 2 - 4} width="20" height="8" rx="4" className="fill-base-100 stroke-base-content/25" />
            <Bar x={(x1 + x2) / 2 - 6} y={(y1 + y2) / 2 - 1.5} w={12} tone="fill-base-content/30" />
          </g>
        ))}
        <Box x={76} y={50} w={48} h={20} tone="primary" />
        <Bar x={88} y={58.5} w={24} tone="fill-base-content/50" />
        {[[40, 22, "secondary"], [160, 22, "accent"], [44, 98, "secondary"], [156, 98, "accent"]].map(([x, y, tone], i) => (
          <g key={i}>
            <Box x={x - 20} y={y - 8} w={40} h={16} tone={tone} />
            <Bar x={x - 11} y={y - 1.5} w={22} />
          </g>
        ))}
      </Frame>
    );
  },
  venn: () => (
    <Frame>
      <circle cx="80" cy="48" r="32" className="fill-primary/20 stroke-primary" strokeWidth="1.25" />
      <circle cx="120" cy="48" r="32" className="fill-secondary/20 stroke-secondary" strokeWidth="1.25" />
      <circle cx="100" cy="80" r="32" className="fill-accent/20 stroke-accent" strokeWidth="1.25" />
      <Label x={66} y={38}>A</Label>
      <Label x={134} y={38}>B</Label>
      <Label x={100} y={96}>C</Label>
    </Frame>
  ),
  iceberg: () => (
    <Frame>
      <rect x="0" y="42" width="200" height="78" className="fill-primary/10" />
      <path d="M0,42 Q12.5,38 25,42 T50,42 T75,42 T100,42 T125,42 T150,42 T175,42 T200,42" className="fill-none stroke-primary/60" strokeWidth="1.25" />
      <polygon points="96,8 120,42 72,42" className="fill-base-100 stroke-base-content/50" strokeWidth="1.25" />
      <polygon points="72,42 120,42 146,70 128,110 66,110 46,74" className="fill-primary/25 stroke-primary/60" strokeWidth="1.25" />
      <Label x={150} y={24} size={7} muted anchor="start">Seen</Label>
      <Label x={156} y={92} size={7} muted anchor="start">Hidden</Label>
    </Frame>
  ),
  fishbone: () => (
    <Frame>
      <Line d="M12,60 H164" />
      <Box x={164} y={50} w={30} h={20} tone="error" />
      <Bar x={170} y={58.5} w={18} />
      {[52, 96, 140].map((x) => (
        <g key={x}>
          <Line d={`M${x},60 L${x - 26},18 M${x},60 L${x - 26},102`} />
          <Line d={`M${x - 10},44 H${x - 24} M${x - 18},31 H${x - 32} M${x - 10},76 H${x - 24} M${x - 18},89 H${x - 32}`} />
          <Bar x={x - 38} y={10} w={24} tone="fill-primary/60" />
          <Bar x={x - 38} y={107} w={24} tone="fill-secondary/60" />
        </g>
      ))}
    </Frame>
  ),
  swot: () => (
    <Frame>
      {[["S", "success", 30, 8], ["W", "error", 101, 8], ["O", "primary", 30, 61], ["T", "secondary", 101, 61]].map(([l, tone, x, y]) => (
        <g key={l}>
          <rect x={x} y={y} width="69" height="51" rx="4" className={tones[tone]} strokeWidth="1.25" />
          <Label x={x + 14} y={y + 14} size={14}>{l}</Label>
          <Bar x={x + 10} y={y + 30} w={44} />
          <Bar x={x + 10} y={y + 38} w={32} />
        </g>
      ))}
    </Frame>
  ),
  matrix: () => (
    <Frame>
      <Arrow pts={[[22, 110], [22, 6]]} />
      <Arrow pts={[[22, 110], [194, 110]]} />
      <Line d="M108,8 V108 M24,58 H192" dashed />
      <Label x={64} y={14} size={6} muted>Quick wins</Label>
      <Label x={150} y={14} size={6} muted>Big bets</Label>
      <Label x={64} y={102} size={6} muted>Fill-ins</Label>
      <Label x={150} y={102} size={6} muted>Skip</Label>
      {[[48, 34, "fill-success"], [76, 44, "fill-success"], [62, 28, "fill-success"], [136, 36, "fill-primary"], [164, 46, "fill-primary"], [56, 80, "fill-secondary"], [88, 74, "fill-secondary"], [150, 84, "fill-error"]].map(([x, y, c], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" className={c} />
      ))}
    </Frame>
  ),
  "decision-tree": () => {
    const leaves = [12, 40, 66, 94];
    return (
      <Frame>
        <Box x={6} y={51} w={38} h={18} tone="primary" label="?" />
        <Arrow pts={[[44, 60], [58, 60], [58, 32], [76, 32]]} />
        <Arrow pts={[[44, 60], [58, 60], [58, 88], [76, 88]]} />
        <Label x={66} y={26} size={6} muted>yes</Label>
        <Label x={66} y={94} size={6} muted>no</Label>
        <Box x={76} y={23} w={38} h={18} tone="secondary" label="?" />
        <Box x={76} y={79} w={38} h={18} tone="secondary" label="?" />
        {leaves.map((y, i) => {
          const from = i < 2 ? 32 : 88;
          return <Arrow key={y} pts={[[114, from], [128, from], [128, y + 7], [148, y + 7]]} />;
        })}
        {leaves.map((y, i) => <Box key={y} x={148} y={y} w={44} h={14} rx={7} tone={i % 2 ? "error" : "success"} />)}
      </Frame>
    );
  },
  tree: () => {
    const level2 = [55, 145];
    const level3 = [30, 80, 120, 170];
    return (
      <Frame>
        {level2.map((x) => <Line key={x} d={`M100,16 L${x},56`} />)}
        {level3.map((x, i) => <Line key={x} d={`M${level2[i < 2 ? 0 : 1]},56 L${x},96`} />)}
        <circle cx="100" cy="16" r="10" className="fill-primary stroke-primary" />
        {level2.map((x) => <circle key={x} cx={x} cy="56" r="10" className="fill-base-100" />)}
        {level2.map((x) => <circle key={x} cx={x} cy="56" r="10" className={tones.secondary} strokeWidth="1.25" />)}
        {level3.map((x) => <circle key={x} cx={x} cy="96" r="10" className="fill-base-100" />)}
        {level3.map((x) => <circle key={x} cx={x} cy="96" r="10" className={tones.accent} strokeWidth="1.25" />)}
      </Frame>
    );
  },
  "org-chart": () => {
    const Person = ({ x, y, w, h, tone }) => (
      <g>
        <rect x={x} y={y} width={w} height={h} rx="3" className={tones[tone]} strokeWidth="1.25" />
        <circle cx={x + 9} cy={y + h / 2} r="5" className="fill-base-content/25" />
        <Bar x={x + 17} y={y + h / 2 - 4} w={w - 24} tone="fill-base-content/45" />
        <Bar x={x + 17} y={y + h / 2 + 1} w={(w - 24) * 0.7} />
      </g>
    );
    Person.propTypes = { x: PropTypes.number, y: PropTypes.number, w: PropTypes.number, h: PropTypes.number, tone: PropTypes.string };
    return (
      <Frame>
        <Line d="M100,28 V42 M36,42 H164 M36,42 V54 M100,42 V54 M164,42 V54 M100,76 V84 M77,84 H123 M77,84 V92 M123,84 V92" />
        <Person x={72} y={6} w={56} h={22} tone="primary" />
        {[11, 75, 139].map((x) => <Person key={x} x={x} y={54} w={50} h={22} tone="secondary" />)}
        <Person x={56} y={92} w={42} h={20} tone="accent" />
        <Person x={102} y={92} w={42} h={20} tone="accent" />
      </Frame>
    );
  },
  timeline: () => (
    <Frame>
      <Arrow pts={[[10, 60], [192, 60]]} />
      {[30, 72, 114, 156].map((x, i) => {
        const up = i % 2 === 0;
        const tone = ["primary", "secondary", "accent", "success"][i];
        return (
          <g key={x}>
            <line x1={x} x2={x} y1="60" y2={up ? 40 : 80} className="stroke-base-content/30" />
            <rect x={x - 18} y={up ? 14 : 80} width="36" height="26" rx="3" className={tones[tone]} strokeWidth="1.25" />
            <Label x={x} y={up ? 22 : 88} size={6}>{2021 + i}</Label>
            <Bar x={x - 12} y={up ? 30 : 96} w={24} />
            <circle cx={x} cy="60" r="4.5" className="fill-base-100 stroke-base-content/60" strokeWidth="1.5" />
          </g>
        );
      })}
    </Frame>
  ),
  pyramid: () => {
    const half = (y) => (72 * (y - 6)) / 106;
    const cuts = [6, 32, 58, 84, 112];
    const fills = ["fill-primary", "fill-primary/70", "fill-primary/45", "fill-primary/25"];
    return (
      <Frame>
        {fills.map((f, i) => {
          const y0 = cuts[i] + (i ? 1.5 : 0);
          const y1 = cuts[i + 1] - 1.5;
          return (
            <polygon
              key={f}
              points={`${100 - half(y0)},${y0} ${100 + half(y0)},${y0} ${100 + half(y1)},${y1} ${100 - half(y1)},${y1}`}
              className={f}
            />
          );
        })}
      </Frame>
    );
  },
};

const DiagramPreview = ({ slug }) => {
  const Preview = previews[slug];
  return Preview ? <Preview /> : null;
};

DiagramPreview.propTypes = { slug: PropTypes.string.isRequired };

export default DiagramPreview;
