// Static SVG illustrations of each storage device, coloured with daisyUI theme tokens.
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
  board: "fill-success/15 stroke-success",
  shell: "fill-base-200 stroke-base-content/40",
  dark: "fill-base-content/80 stroke-base-content",
  muted: "fill-base-100 stroke-base-content/40",
};

const Label = ({ x, y, size = 7, className = "fill-base-content font-semibold", children }) => (
  <text x={x} y={y} textAnchor="middle" dominantBaseline="central" style={{ fontSize: size }} className={className}>
    {children}
  </text>
);
Label.propTypes = { x: PropTypes.number, y: PropTypes.number, size: PropTypes.number, className: PropTypes.string, children: PropTypes.node };

const Bar = ({ x, y, w = 20, tone = "fill-base-content/25" }) => <rect x={x} y={y} width={w} height="3" rx="1.5" className={tone} />;
Bar.propTypes = { x: PropTypes.number, y: PropTypes.number, w: PropTypes.number, tone: PropTypes.string };

const Wire = ({ d, dashed = false }) => (
  <path d={d} className="fill-none stroke-base-content/40" strokeWidth="1.5" strokeDasharray={dashed ? "3 2" : undefined} />
);
Wire.propTypes = { d: PropTypes.string.isRequired, dashed: PropTypes.bool };

// Row of gold edge contacts
const Contacts = ({ x, y, n, w = 3, h = 8, gap = 2 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={x + i * (w + gap)} y={y} width={w} height={h} rx="0.5" className="fill-warning" />)}
  </g>
);
Contacts.propTypes = { x: PropTypes.number, y: PropTypes.number, n: PropTypes.number, w: PropTypes.number, h: PropTypes.number, gap: PropTypes.number };

// Small client devices for network diagrams
const Laptop = ({ x, y }) => (
  <g strokeWidth="1.25">
    <rect x={x + 3} y={y} width="26" height="16" rx="1.5" className={tones.muted} />
    <rect x={x + 6} y={y + 3} width="20" height="10" className="fill-primary/20" />
    <path d={`M${x},${y + 18} H${x + 32} L${x + 29},${y + 21} H${x + 3} Z`} className={tones.shell} />
  </g>
);
const Phone = ({ x, y }) => (
  <g strokeWidth="1.25">
    <rect x={x} y={y} width="13" height="22" rx="2.5" className={tones.muted} />
    <rect x={x + 2} y={y + 3} width="9" height="14" className="fill-secondary/20" />
  </g>
);
const Monitor = ({ x, y, tone = "fill-accent/20" }) => (
  <g strokeWidth="1.25">
    <rect x={x} y={y} width="30" height="19" rx="1.5" className={tones.muted} />
    <rect x={x + 3} y={y + 3} width="24" height="13" className={tone} />
    <path d={`M${x + 15},${y + 19} V${y + 24} M${x + 9},${y + 24} H${x + 21}`} className="stroke-base-content/50" />
  </g>
);
const pos = { x: PropTypes.number, y: PropTypes.number, tone: PropTypes.string };
Laptop.propTypes = pos;
Phone.propTypes = pos;
Monitor.propTypes = pos;

// Front of a drive bay with a status light
const Bay = ({ x, y, w, h = 12, led = "fill-success" }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="2" className="fill-base-100 stroke-base-content/30" />
    <Bar x={x + 4} y={y + h / 2 - 1.5} w={w * 0.45} />
    <circle cx={x + w - 5} cy={y + h / 2} r="1.8" className={led} />
  </g>
);
Bay.propTypes = { x: PropTypes.number, y: PropTypes.number, w: PropTypes.number, h: PropTypes.number, led: PropTypes.string };

// Top-down view of an open hard drive
const HardDrive = ({ cache = false }) => (
  <g strokeWidth="1.25">
    <rect x="52" y="6" width="96" height="108" rx="6" className={tones.shell} />
    {[[58, 12], [142, 12], [58, 108], [142, 108]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="2" className="fill-base-content/30" />)}
    <circle cx="96" cy="50" r="36" className="fill-base-content/10 stroke-base-content/40" />
    {[28, 20, 12].map((r) => <circle key={r} cx="96" cy="50" r={r} className="fill-none stroke-base-content/15" />)}
    <circle cx="96" cy="50" r="6" className="fill-base-content/40" />
    <circle cx="134" cy="96" r="7" className={tones.dark} />
    <path d="M134,96 L104,44" className="stroke-primary" strokeWidth="4" strokeLinecap="round" />
    {cache && (
      <g>
        <rect x="60" y="92" width="26" height="16" rx="1.5" className={tones.dark} />
        <Label x={73} y={100} size={5.5} className="fill-base-100 font-semibold">cache</Label>
      </g>
    )}
  </g>
);
HardDrive.propTypes = { cache: PropTypes.bool };

const previews = {
  hdd: () => <Frame><HardDrive /></Frame>,
  sshd: () => <Frame><HardDrive cache /></Frame>,
  ssd: () => (
    <Frame>
      <rect x="36" y="38" width="5" height="44" rx="1" className="fill-base-content/50" />
      <rect x="40" y="18" width="124" height="84" rx="6" className={tones.shell} strokeWidth="1.25" />
      <rect x="54" y="30" width="96" height="60" rx="4" className={tones.primary} strokeWidth="1.25" />
      <Label x={102} y={52} size={16}>SSD</Label>
      <Bar x={84} y={70} w={36} />
      <Bar x={90} y={77} w={24} />
    </Frame>
  ),
  nvme: () => (
    <Frame>
      <path d="M18,46 H176 A4,4 0 0 1 176,54 V66 A4,4 0 0 1 176,74 H18 Z" className={tones.board} strokeWidth="1.25" />
      <circle cx="178" cy="60" r="4" className="fill-base-200 stroke-base-content/40" />
      <Contacts x={20} y={49} n={3} w={2} h={22} gap={2} />
      <Contacts x={36} y={49} n={2} w={2} h={22} gap={2} />
      {[52, 92, 132].map((x, i) => (
        <rect key={x} x={x} y={50} width={i ? 32 : 28} height="20" rx="1.5" className="fill-base-content/80" />
      ))}
      <Label x={66} y={60} size={6} className="fill-base-100 font-semibold">CTRL</Label>
      <Label x={108} y={60} size={6} className="fill-base-100 font-semibold">NAND</Label>
      <Label x={148} y={60} size={6} className="fill-base-100 font-semibold">NAND</Label>
      <Label x={100} y={88} size={7} className="fill-base-content/60">M.2 2280</Label>
    </Frame>
  ),
  emmc: () => (
    <Frame>
      <rect x="28" y="12" width="144" height="96" rx="5" className={tones.board} strokeWidth="1.25" />
      <path d="M40,30 H78 M40,46 H78 M40,74 H78 M122,40 H160 M122,60 H160 M122,80 H160 M100,24 V38 M100,82 V96" className="stroke-success/50" strokeWidth="1.5" />
      <rect x="78" y="38" width="44" height="44" rx="2" className="fill-base-content/80" />
      <Label x={100} y={60} size={8} className="fill-base-100 font-semibold">eMMC</Label>
      {[[34, 18], [166, 18], [34, 102], [166, 102]].map(([cx, cy]) => <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="2.5" className="fill-base-100 stroke-success" />)}
    </Frame>
  ),
  usb: () => (
    <Frame>
      <rect x="150" y="48" width="34" height="24" rx="1.5" className="fill-base-200 stroke-base-content/50" strokeWidth="1.25" />
      <rect x="164" y="54" width="6" height="4" className="fill-base-content/40" />
      <rect x="164" y="62" width="6" height="4" className="fill-base-content/40" />
      <rect x="40" y="40" width="114" height="40" rx="10" className={tones.primary} strokeWidth="1.25" />
      <circle cx="54" cy="60" r="5" className="fill-base-100 stroke-primary" strokeWidth="1.25" />
      <Bar x={74} y={58.5} w={50} />
      <circle cx="140" cy="60" r="2" className="fill-success" />
    </Frame>
  ),
  sd: () => (
    <Frame>
      <path d="M72,10 H118 L132,24 V110 H72 Z" className={tones.secondary} strokeWidth="1.25" />
      <Contacts x={78} y={14} n={8} w={4} h={11} gap={1.5} />
      <rect x="66" y="42" width="6" height="14" rx="1" className="fill-base-content/60" />
      <rect x="80" y="44" width="44" height="56" rx="3" className="fill-base-100 stroke-base-content/20" />
      <Label x={102} y={62} size={14}>SD</Label>
      <Bar x={88} y={80} w={28} />
      <Bar x={92} y={88} w={20} />
    </Frame>
  ),
  microsd: () => (
    <Frame>
      <path d="M82,22 H118 V48 L114,52 V58 L120,62 V102 H82 Z" className={tones.accent} strokeWidth="1.25" />
      <Contacts x={85} y={25} n={8} w={2.5} h={10} gap={1.4} />
      <Label x={101} y={74} size={9}>micro</Label>
      <Label x={101} y={86} size={9}>SD</Label>
      <circle cx="152" cy="80" r="13" className="fill-warning/20 stroke-warning" strokeWidth="1.25" strokeDasharray="2 2" />
      <Label x={152} y={80} size={5.5} className="fill-base-content/60">coin</Label>
    </Frame>
  ),
  cfexpress: () => (
    <Frame>
      <rect x="62" y="18" width="76" height="86" rx="4" className={tones.dark} strokeWidth="1.25" />
      <rect x="66" y="22" width="68" height="6" rx="1" className="fill-warning/70" />
      <rect x="70" y="40" width="60" height="40" rx="2" className="fill-primary" />
      <Label x={100} y={54} size={8} className="fill-primary-content font-semibold">CFexpress</Label>
      <Label x={100} y={67} size={6} className="fill-primary-content/80">Type B</Label>
      <Bar x={78} y={90} w={44} tone="fill-base-100/50" />
    </Frame>
  ),
  "ext-hdd": () => (
    <Frame>
      <Wire d="M100,104 C100,116 150,116 160,98 V88" />
      <rect x="154" y="78" width="12" height="12" rx="2" className={tones.shell} />
      <rect x="54" y="10" width="92" height="94" rx="10" className={tones.secondary} strokeWidth="1.25" />
      <circle cx="100" cy="50" r="22" className="fill-none stroke-secondary/40" />
      <circle cx="100" cy="50" r="4" className="fill-secondary/60" />
      <circle cx="132" cy="94" r="2" className="fill-success" />
      <Bar x={64} y={92} w={30} />
    </Frame>
  ),
  "ext-ssd": () => (
    <Frame>
      <Wire d="M140,60 C160,60 160,96 180,96" />
      <rect x="176" y="91" width="10" height="10" rx="2" className={tones.shell} />
      <rect x="64" y="26" width="76" height="68" rx="14" className={tones.dark} strokeWidth="1.25" />
      <rect x="136" y="55" width="5" height="10" rx="2" className="fill-base-200" />
      <Label x={102} y={56} size={10} className="fill-base-100 font-semibold">SSD</Label>
      <Label x={102} y={70} size={6} className="fill-base-100/70">USB-C</Label>
    </Frame>
  ),
  nas: () => (
    <Frame>
      <Wire d="M72,30 H48 M72,90 H44 M128,30 H156 M128,90 H158" dashed />
      <Laptop x={10} y={20} />
      <Phone x={30} y={79} />
      <Monitor x={158} y={18} />
      <Monitor x={160} y={80} tone="fill-secondary/20" />
      <rect x="72" y="8" width="56" height="104" rx="6" className={tones.shell} strokeWidth="1.25" />
      {[16, 33, 50, 67].map((y) => <Bay key={y} x={78} y={y} w={44} h={14} />)}
      <circle cx="84" cy="98" r="3" className="fill-primary" />
      <Label x={108} y={98} size={7}>NAS</Label>
    </Frame>
  ),
  san: () => (
    <Frame>
      <Wire d="M56,26 H82 V56 M56,52 H82 M56,78 H82 V64 M118,60 H144" />
      {[18, 44, 70].map((y) => (
        <g key={y}>
          <rect x="8" y={y} width="48" height="16" rx="2" className={tones.muted} strokeWidth="1.25" />
          <Bar x={14} y={y + 6.5} w={20} />
          <circle cx="50" cy={y + 8} r="1.8" className="fill-success" />
        </g>
      ))}
      <Label x={32} y={100} size={6} className="fill-base-content/60">servers</Label>
      <rect x="82" y="50" width="36" height="20" rx="3" className={tones.primary} strokeWidth="1.25" />
      <Label x={100} y={60} size={6.5}>Switch</Label>
      <rect x="144" y="12" width="48" height="96" rx="4" className={tones.shell} strokeWidth="1.25" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={150 + (i % 3) * 13} y={18 + Math.floor(i / 3) * 20} width="10" height="16" rx="1.5" className={i % 4 ? "fill-base-100 stroke-base-content/30" : "fill-accent/30 stroke-accent"} />
      ))}
      <Label x={168} y={114} size={6} className="fill-base-content/60">storage</Label>
    </Frame>
  ),
  das: () => (
    <Frame>
      <Wire d="M58,66 C90,66 100,66 128,66" />
      <Label x={93} y={58} size={6} className="fill-base-content/60">USB / SAS</Label>
      <rect x="20" y="28" width="38" height="76" rx="4" className={tones.shell} strokeWidth="1.25" />
      <circle cx="39" cy="40" r="3" className="fill-primary" />
      <Bar x={27} y={52} w={24} />
      <Bar x={27} y={58} w={24} />
      <rect x="128" y="28" width="54" height="76" rx="4" className={tones.shell} strokeWidth="1.25" />
      {[134, 146, 158, 170].map((x) => (
        <g key={x}>
          <rect x={x} y="36" width="8" height="60" rx="1.5" className="fill-base-100 stroke-base-content/30" />
          <circle cx={x + 4} cy="90" r="1.5" className="fill-success" />
        </g>
      ))}
    </Frame>
  ),
  raid: () => {
    const blocks = [["A1", "A2", "A3", "Ap"], ["B1", "B2", "Bp", "B3"], ["C1", "Cp", "C2", "C3"], ["Dp", "D1", "D2", "D3"]];
    return (
      <Frame>
        <Label x={100} y={8} size={7} className="fill-base-content/60 font-semibold">RAID 5</Label>
        {[0, 1, 2, 3].map((d) => {
          const x = 20 + d * 42;
          return (
            <g key={d}>
              <rect x={x} y={16} width="36" height="98" rx="5" className={tones.shell} strokeWidth="1.25" />
              {blocks.map((row, r) => {
                const parity = row[d].endsWith("p");
                return (
                  <g key={r}>
                    <rect x={x + 4} y={22 + r * 22} width="28" height="18" rx="2" className={parity ? "fill-accent/30 stroke-accent" : "fill-primary/15 stroke-primary"} />
                    <Label x={x + 18} y={31 + r * 22} size={6.5}>{row[d]}</Label>
                  </g>
                );
              })}
            </g>
          );
        })}
      </Frame>
    );
  },
  tape: () => (
    <Frame>
      <rect x="48" y="14" width="104" height="92" rx="5" className={tones.dark} strokeWidth="1.25" />
      <rect x="56" y="20" width="88" height="18" rx="2" className="fill-base-100" />
      <Label x={78} y={29} size={8} className="fill-base-content font-semibold">LTO-9</Label>
      <Bar x={102} y={27.5} w={34} />
      <rect x="66" y="46" width="68" height="50" rx="3" className="fill-base-100/15" />
      <circle cx="100" cy="71" r="21" className="fill-warning/40" />
      <circle cx="100" cy="71" r="8" className="fill-base-200 stroke-base-content/40" />
      <rect x="140" y="88" width="10" height="12" rx="1" className="fill-base-200" />
    </Frame>
  ),
  optical: () => (
    <Frame>
      <circle cx="100" cy="60" r="52" className="fill-base-200 stroke-base-content/40" strokeWidth="1.25" />
      <path d="M100,8 A52,52 0 0 1 152,60 L118,60 A18,18 0 0 0 100,42 Z" className="fill-primary/20" />
      <path d="M48,60 A52,52 0 0 0 100,112 L100,78 A18,18 0 0 1 82,60 Z" className="fill-accent/20" />
      {[44, 36, 28].map((r) => <circle key={r} cx="100" cy="60" r={r} className="fill-none stroke-base-content/10" />)}
      <circle cx="100" cy="60" r="18" className="fill-base-100 stroke-base-content/30" />
      <circle cx="100" cy="60" r="7" className="fill-base-200 stroke-base-content/40" />
    </Frame>
  ),
  object: () => (
    <Frame>
      <path d="M52,34 H148 L136,108 H64 Z" className={tones.primary} strokeWidth="1.25" />
      <ellipse cx="100" cy="34" rx="48" ry="10" className="fill-primary/25 stroke-primary" strokeWidth="1.25" />
      {[["img", 76, 60, "secondary"], ["csv", 112, 58, "accent"], ["mp4", 88, 84, "accent"], ["log", 120, 86, "secondary"]].map(([t, x, y, tone]) => (
        <g key={t}>
          <rect x={x - 12} y={y - 9} width="24" height="18" rx="2" className={tones[tone]} strokeWidth="1.25" />
          <Label x={x} y={y} size={6.5}>{t}</Label>
        </g>
      ))}
      <Label x={100} y={14} size={7} className="fill-base-content/60 font-semibold">bucket</Label>
    </Frame>
  ),
  block: () => (
    <Frame>
      <rect x="14" y="44" width="50" height="32" rx="4" className={tones.secondary} strokeWidth="1.25" />
      <Label x={39} y={60} size={9}>VM</Label>
      <Wire d="M64,60 H96" />
      <rect x="96" y="18" width="90" height="84" rx="5" className={tones.shell} strokeWidth="1.25" />
      {Array.from({ length: 15 }, (_, i) => (
        <rect key={i} x={102 + (i % 5) * 16.5} y={24 + Math.floor(i / 5) * 22} width="13" height="17" rx="1.5" className={[1, 4, 6, 7, 12].includes(i) ? "fill-primary/60" : "fill-primary/15"} />
      ))}
      <Label x={141} y={110} size={6} className="fill-base-content/60">volume</Label>
    </Frame>
  ),
  file: () => (
    <Frame>
      <Wire d="M44,24 H70 V52 M44,60 H78 M44,96 H70 V68 M122,60 H156" />
      {[16, 52, 88].map((y) => (
        <g key={y}>
          <rect x="8" y={y} width="36" height="16" rx="2" className={tones.muted} strokeWidth="1.25" />
          <circle cx="38" cy={y + 8} r="1.8" className="fill-success" />
          <Bar x={13} y={y + 6.5} w={16} />
        </g>
      ))}
      <path d="M78,44 H94 L99,49 H122 V78 H78 Z" className={tones.primary} strokeWidth="1.25" />
      {[16, 52, 88].map((y) => (
        <g key={`r${y}`}>
          <rect x="156" y={y} width="36" height="16" rx="2" className={tones.muted} strokeWidth="1.25" />
          <circle cx="186" cy={y + 8} r="1.8" className="fill-success" />
          <Bar x={161} y={y + 6.5} w={16} />
        </g>
      ))}
      <Wire d="M156,24 H140 V52 M156,96 H140 V68" />
    </Frame>
  ),
  drive: () => (
    <Frame>
      <g className="fill-primary/20">
        <circle cx="80" cy="40" r="16" />
        <circle cx="102" cy="30" r="22" />
        <circle cx="124" cy="42" r="14" />
        <rect x="64" y="38" width="74" height="18" rx="9" />
      </g>
      <path d="M90,32 H98 L101,35 H112 V48 H90 Z" className="fill-base-100 stroke-primary" strokeWidth="1.25" />
      <Wire d="M84,62 L62,84 M66,72 L84,62 L82,76" />
      <Wire d="M122,62 L140,82 M138,68 L122,62 L126,76" />
      <Laptop x={30} y={88} />
      <Phone x={138} y={86} />
    </Frame>
  ),
  floppy: () => (
    <Frame>
      <path d="M54,12 H140 L148,20 V108 H54 Z" className={tones.dark} strokeWidth="1.25" />
      <rect x="76" y="12" width="48" height="34" rx="1" className="fill-base-200 stroke-base-content/40" />
      <rect x="104" y="18" width="10" height="22" rx="1" className="fill-base-content/70" />
      <rect x="66" y="58" width="70" height="50" rx="2" className="fill-base-100" />
      <Bar x={74} y={68} w={54} />
      <Bar x={74} y={78} w={54} />
      <Bar x={74} y={88} w={40} />
      <rect x="58" y="98" width="5" height="5" className="fill-base-200" />
    </Frame>
  ),
};

const StoragePreview = ({ slug }) => {
  const Preview = previews[slug];
  return Preview ? <Preview /> : null;
};

StoragePreview.propTypes = { slug: PropTypes.string.isRequired };

export default StoragePreview;
