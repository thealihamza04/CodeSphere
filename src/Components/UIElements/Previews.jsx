// Static, non-interactive previews of each UI element, drawn with Tailwind + daisyUI tokens.
import PropTypes from "prop-types";
import {
  LuBold, LuCalendar, LuCheck, LuChevronDown, LuChevronRight, LuCircleAlert, LuCopy,
  LuInbox, LuItalic, LuMail, LuSearch, LuSettings, LuUnderline, LuX, LuHouse, LuUser,
} from "react-icons/lu";

// Grey bar standing in for text
const Bar = ({ w = "w-16", h = "h-2", tone = "bg-base-content/20" }) => (
  <span className={`block rounded-full ${w} ${h} ${tone}`} />
);
Bar.propTypes = { w: PropTypes.string, h: PropTypes.string, tone: PropTypes.string };

const Surface = ({ className = "", children }) => (
  <div className={`rounded-lg border border-base-300 bg-base-100 shadow-sm ${className}`}>{children}</div>
);
Surface.propTypes = { className: PropTypes.string, children: PropTypes.node };

const Btn = ({ variant = "primary", className = "", children }) => {
  const styles = {
    primary: "bg-primary text-primary-content",
    outline: "border border-base-300 bg-base-100 text-base-content",
    ghost: "text-base-content",
  };
  return (
    <span className={`inline-flex items-center justify-center gap-1.5 rounded-md px-3 h-8 text-xs font-semibold ${styles[variant]} ${className}`}>
      {children}
    </span>
  );
};
Btn.propTypes = { variant: PropTypes.string, className: PropTypes.string, children: PropTypes.node };

const Field = ({ className = "", children }) => (
  <span className={`flex items-center gap-2 h-8 rounded-md border border-base-300 bg-base-100 px-2.5 text-xs text-base-content/60 ${className}`}>
    {children}
  </span>
);
Field.propTypes = { className: PropTypes.string, children: PropTypes.node };

const Backdrop = ({ children }) => (
  <div className="relative flex items-center justify-center w-full h-full rounded-lg bg-base-content/10">{children}</div>
);
Backdrop.propTypes = { children: PropTypes.node };

const MenuList = ({ items, active = -1 }) => (
  <Surface className="w-36 p-1">
    {items.map((item, i) =>
      item === "-" ? (
        <span key={i} className="block my-1 border-t border-base-300" />
      ) : (
        <span
          key={i}
          className={`flex items-center justify-between rounded px-2 py-1 text-[11px] ${i === active ? "bg-base-200 text-base-content" : "text-base-content/80"}`}
        >
          {item}
        </span>
      )
    )}
  </Surface>
);
MenuList.propTypes = { items: PropTypes.arrayOf(PropTypes.string).isRequired, active: PropTypes.number };

const days = Array.from({ length: 28 }, (_, i) => i + 1);

const previews = {
  accordion: () => (
    <div className="w-48 divide-y divide-base-300 text-xs">
      <div className="flex justify-between py-2 font-semibold">Is it accessible? <LuChevronDown className="rotate-180" /></div>
      <p className="pb-2 text-[11px] text-base-content/70">Yes. It follows WAI-ARIA.</p>
      <div className="flex justify-between py-2 font-semibold">Is it styled? <LuChevronDown /></div>
      <div className="flex justify-between py-2 font-semibold">Is it animated? <LuChevronDown /></div>
    </div>
  ),
  alert: () => (
    <Surface className="flex w-52 gap-2 p-3">
      <LuCircleAlert className="mt-0.5 shrink-0 text-error" />
      <div className="space-y-1">
        <p className="text-xs font-semibold">Payment failed</p>
        <p className="text-[11px] text-base-content/70">Check your card details.</p>
      </div>
    </Surface>
  ),
  "alert-dialog": () => (
    <Backdrop>
      <Surface className="w-44 p-3 space-y-2">
        <p className="text-xs font-semibold">Delete project?</p>
        <p className="text-[11px] text-base-content/70">This can&apos;t be undone.</p>
        <div className="flex justify-end gap-1.5">
          <Btn variant="outline" className="h-6 px-2 text-[10px]">Cancel</Btn>
          <Btn className="h-6 px-2 text-[10px] bg-error text-error-content">Delete</Btn>
        </div>
      </Surface>
    </Backdrop>
  ),
  "aspect-ratio": () => (
    <div className="relative flex items-center justify-center w-44 aspect-video rounded-md bg-gradient-to-br from-primary/40 to-secondary/40">
      <span className="text-xs font-bold text-base-content/70">16 : 9</span>
    </div>
  ),
  avatar: () => (
    <div className="flex -space-x-2">
      {["AH", "JD", "MK"].map((t, i) => (
        <span key={t} className={`flex items-center justify-center size-10 rounded-full border-2 border-base-100 text-xs font-bold ${["bg-primary text-primary-content", "bg-secondary text-secondary-content", "bg-accent text-accent-content"][i]}`}>{t}</span>
      ))}
    </div>
  ),
  badge: () => (
    <div className="flex flex-wrap justify-center gap-1.5">
      <span className="rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-primary-content">Default</span>
      <span className="rounded-full bg-base-200 px-2.5 py-0.5 text-[11px] font-semibold">Secondary</span>
      <span className="rounded-full border border-base-300 px-2.5 py-0.5 text-[11px] font-semibold">Outline</span>
      <span className="rounded-full bg-error px-2.5 py-0.5 text-[11px] font-semibold text-error-content">Error</span>
    </div>
  ),
  breadcrumb: () => (
    <div className="flex items-center gap-1.5 text-xs text-base-content/60">
      Home <LuChevronRight /> Docs <LuChevronRight /> <span className="font-semibold text-base-content">Button</span>
    </div>
  ),
  button: () => (
    <div className="flex flex-wrap justify-center gap-2">
      <Btn>Primary</Btn>
      <Btn variant="outline">Outline</Btn>
      <Btn variant="ghost">Ghost</Btn>
    </div>
  ),
  "button-group": () => (
    <div className="flex divide-x divide-base-300 rounded-md border border-base-300 bg-base-100 text-xs font-semibold">
      {["Archive", "Report", "Snooze"].map((t) => <span key={t} className="px-3 py-2">{t}</span>)}
    </div>
  ),
  calendar: () => (
    <Surface className="p-2">
      <p className="mb-1 text-center text-[10px] font-semibold">February</p>
      <div className="grid grid-cols-7 gap-0.5 text-[9px]">
        {days.map((d) => (
          <span key={d} className={`flex size-4 items-center justify-center rounded ${d === 14 ? "bg-primary text-primary-content" : "text-base-content/80"}`}>{d}</span>
        ))}
      </div>
    </Surface>
  ),
  card: () => (
    <Surface className="w-48 p-3 space-y-2">
      <p className="text-xs font-semibold">Create project</p>
      <p className="text-[11px] text-base-content/70">Deploy in one click.</p>
      <Field>Project name</Field>
      <div className="flex justify-end"><Btn className="h-7 text-[11px]">Create</Btn></div>
    </Surface>
  ),
  carousel: () => (
    <div className="flex items-center gap-2">
      <span className="flex size-6 items-center justify-center rounded-full border border-base-300 bg-base-100"><LuChevronRight className="rotate-180 size-3" /></span>
      <Surface className="flex size-24 items-center justify-center text-2xl font-bold">2</Surface>
      <span className="flex size-6 items-center justify-center rounded-full border border-base-300 bg-base-100"><LuChevronRight className="size-3" /></span>
    </div>
  ),
  chart: () => (
    <div className="flex items-end gap-1.5 h-24 border-b border-l border-base-300 px-2">
      {[40, 70, 55, 90, 65, 80].map((h, i) => (
        <span key={i} className="w-4 rounded-t bg-primary" style={{ height: `${h}%`, opacity: 0.55 + i * 0.07 }} />
      ))}
    </div>
  ),
  checkbox: () => (
    <div className="space-y-2 text-xs">
      <span className="flex items-center gap-2"><span className="flex size-4 items-center justify-center rounded bg-primary text-primary-content"><LuCheck className="size-3" /></span>Accept terms</span>
      <span className="flex items-center gap-2"><span className="size-4 rounded border border-base-content/40" />Send emails</span>
    </div>
  ),
  "code-block": () => (
    <div className="relative w-52 rounded-lg bg-base-content p-3 font-mono text-[10px] leading-relaxed text-base-100">
      <LuCopy className="absolute right-2 top-2 size-3 opacity-60" />
      <p><span className="text-secondary">npm</span> install react</p>
      <p><span className="text-accent">const</span> app = createApp()</p>
    </div>
  ),
  collapsible: () => (
    <div className="w-48 space-y-1.5 text-xs">
      <div className="flex items-center justify-between font-semibold">3 starred repos <LuChevronDown className="rotate-180" /></div>
      {["radix-ui/primitives", "shadcn/ui"].map((r) => <Surface key={r} className="px-2 py-1.5 font-mono text-[10px]">{r}</Surface>)}
    </div>
  ),
  combobox: () => (
    <div className="w-44 space-y-1">
      <Field className="justify-between text-base-content">Next.js <LuChevronDown /></Field>
      <Surface className="p-1 text-[11px]">
        <span className="flex items-center gap-1 rounded bg-base-200 px-2 py-1"><LuCheck className="size-3" />Next.js</span>
        <span className="block px-2 py-1 pl-6 text-base-content/80">SvelteKit</span>
        <span className="block px-2 py-1 pl-6 text-base-content/80">Nuxt</span>
      </Surface>
    </div>
  ),
  command: () => (
    <Surface className="w-52">
      <span className="flex items-center gap-2 border-b border-base-300 px-2.5 py-2 text-[11px] text-base-content/60"><LuSearch />Type a command…</span>
      <div className="p-1 text-[11px]">
        <span className="flex items-center gap-2 rounded bg-base-200 px-2 py-1"><LuCalendar className="size-3" />Calendar</span>
        <span className="flex items-center gap-2 px-2 py-1 text-base-content/80"><LuSettings className="size-3" />Settings</span>
      </div>
    </Surface>
  ),
  "context-menu": () => (
    <div className="relative w-52 h-28 rounded-lg border border-dashed border-base-content/30">
      <span className="absolute left-2 top-2 text-[10px] text-base-content/50">Right-click here</span>
      <div className="absolute left-12 top-6"><MenuList items={["Back", "Reload", "-", "Inspect"]} active={1} /></div>
    </div>
  ),
  "data-table": () => (
    <Surface className="w-56 text-[10px]">
      <div className="flex gap-1 border-b border-base-300 p-1.5"><Field className="h-6 flex-1 text-[10px]">Filter emails…</Field></div>
      {["Status ↕ · Email · Amount", "Paid · ken@x.com · $316", "Pending · abe@x.com · $242"].map((r, i) => (
        <div key={r} className={`border-b border-base-300 px-2 py-1 ${i === 0 ? "font-semibold" : "text-base-content/80"}`}>{r}</div>
      ))}
      <div className="flex justify-end gap-1 p-1"><span className="rounded border border-base-300 px-1.5">Prev</span><span className="rounded border border-base-300 px-1.5">Next</span></div>
    </Surface>
  ),
  "date-picker": () => (
    <Field className="w-44 text-base-content"><LuCalendar />February 14, 2026</Field>
  ),
  dialog: () => (
    <Backdrop>
      <Surface className="relative w-44 p-3 space-y-2">
        <LuX className="absolute right-2 top-2 size-3 text-base-content/60" />
        <p className="text-xs font-semibold">Edit profile</p>
        <Field className="h-6 text-[10px]">Ali Hamza</Field>
        <div className="flex justify-end"><Btn className="h-6 px-2 text-[10px]">Save</Btn></div>
      </Surface>
    </Backdrop>
  ),
  drawer: () => (
    <Backdrop>
      <div className="absolute inset-x-3 bottom-0 rounded-t-xl border border-base-300 bg-base-100 p-3 space-y-2">
        <span className="mx-auto block h-1 w-8 rounded-full bg-base-content/30" />
        <p className="text-center text-xs font-semibold">Move goal</p>
        <p className="text-center text-xl font-black">350</p>
      </div>
    </Backdrop>
  ),
  "dropdown-menu": () => (
    <div className="space-y-1">
      <Btn variant="outline">Open <LuChevronDown /></Btn>
      <MenuList items={["Profile", "Billing", "-", "Log out"]} active={0} />
    </div>
  ),
  empty: () => (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <span className="flex size-10 items-center justify-center rounded-lg bg-base-200"><LuInbox /></span>
      <p className="text-xs font-semibold">No messages yet</p>
      <p className="text-[11px] text-base-content/60">They will show up here.</p>
    </div>
  ),
  field: () => (
    <div className="w-48 space-y-1">
      <p className="text-xs font-semibold">Username</p>
      <Field className="border-error text-base-content">ali</Field>
      <p className="text-[10px] text-error">Must be at least 4 characters.</p>
    </div>
  ),
  "hover-card": () => (
    <div className="space-y-1">
      <span className="text-xs font-semibold text-primary underline">@nextjs</span>
      <Surface className="flex w-48 gap-2 p-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-base-content text-[10px] font-bold text-base-100">N</span>
        <div className="space-y-1"><p className="text-xs font-semibold">@nextjs</p><p className="text-[10px] text-base-content/70">The React framework.</p></div>
      </Surface>
    </div>
  ),
  input: () => <Field className="w-48">you@example.com</Field>,
  "input-group": () => (
    <div className="flex w-52 overflow-hidden rounded-md border border-base-300 bg-base-100 text-xs">
      <span className="flex items-center bg-base-200 px-2 text-base-content/70">https://</span>
      <span className="flex-1 px-2 py-2 text-base-content/60">example.com</span>
      <span className="flex items-center px-2"><LuSearch /></span>
    </div>
  ),
  "input-otp": () => (
    <div className="flex items-center gap-1.5">
      {["4", "2", "7"].map((d, i) => <span key={i} className="flex size-8 items-center justify-center rounded-md border border-base-300 bg-base-100 text-sm font-bold">{d}</span>)}
      <span className="text-base-content/40">–</span>
      {[0, 1, 2].map((i) => <span key={i} className={`size-8 rounded-md border bg-base-100 ${i === 0 ? "border-primary ring-2 ring-primary/30" : "border-base-300"}`} />)}
    </div>
  ),
  item: () => (
    <Surface className="flex w-56 items-center gap-2.5 p-2.5">
      <span className="flex size-8 items-center justify-center rounded-md bg-base-200"><LuUser /></span>
      <div className="flex-1 space-y-1"><p className="text-xs font-semibold">Ali Hamza</p><p className="text-[10px] text-base-content/60">Last seen 5m ago</p></div>
      <Btn variant="outline" className="h-6 px-2 text-[10px]">Invite</Btn>
    </Surface>
  ),
  kbd: () => (
    <div className="flex items-center gap-1 text-xs">
      {["⌘", "Shift", "K"].map((k) => <kbd key={k} className="rounded border border-b-2 border-base-300 bg-base-200 px-1.5 py-0.5 font-mono text-[11px]">{k}</kbd>)}
    </div>
  ),
  label: () => (
    <div className="w-44 space-y-1">
      <p className="text-xs font-semibold">Email address</p>
      <Field>you@example.com</Field>
    </div>
  ),
  menubar: () => (
    <div className="space-y-1">
      <Surface className="flex gap-1 p-1 text-[11px] font-semibold">
        {["File", "Edit", "View", "Help"].map((t, i) => <span key={t} className={`rounded px-2 py-0.5 ${i === 0 ? "bg-base-200" : ""}`}>{t}</span>)}
      </Surface>
      <MenuList items={["New Tab   ⌘T", "New Window", "-", "Print"]} />
    </div>
  ),
  "native-select": () => (
    <Field className="w-44 justify-between text-base-content">Select a fruit <LuChevronDown /></Field>
  ),
  "navigation-menu": () => (
    <div className="space-y-1">
      <div className="flex gap-3 text-[11px] font-semibold">
        <span className="flex items-center gap-0.5 rounded bg-base-200 px-2 py-1">Getting started <LuChevronDown className="rotate-180" /></span>
        <span className="flex items-center gap-0.5 px-2 py-1">Components <LuChevronDown /></span>
      </div>
      <Surface className="grid w-56 grid-cols-2 gap-2 p-2">
        {["Introduction", "Installation", "Typography", "Theming"].map((t) => (
          <div key={t} className="space-y-1"><p className="text-[10px] font-semibold">{t}</p><Bar w="w-16" h="h-1.5" /></div>
        ))}
      </Surface>
    </div>
  ),
  pagination: () => (
    <div className="flex items-center gap-1 text-[11px] font-semibold">
      <span className="px-1.5">‹ Prev</span>
      {["1", "2", "3"].map((p) => <span key={p} className={`flex size-7 items-center justify-center rounded-md ${p === "2" ? "border border-base-300 bg-base-100" : ""}`}>{p}</span>)}
      <span className="px-1">…</span>
      <span className="px-1.5">Next ›</span>
    </div>
  ),
  popover: () => (
    <div className="flex flex-col items-center">
      <Btn variant="outline">Dimensions</Btn>
      <span className="size-2 rotate-45 -mb-1 mt-1 border-l border-t border-base-300 bg-base-100" />
      <Surface className="w-44 p-2.5 space-y-1.5">
        {["Width", "Height"].map((t) => <div key={t} className="flex items-center justify-between text-[10px]">{t}<Field className="h-5 w-16 text-[10px]">100%</Field></div>)}
      </Surface>
    </div>
  ),
  progress: () => (
    <div className="w-48 space-y-1.5">
      <div className="flex justify-between text-[11px]"><span>Uploading</span><span className="font-semibold">66%</span></div>
      <div className="h-2 rounded-full bg-base-300"><div className="h-full w-2/3 rounded-full bg-primary" /></div>
    </div>
  ),
  "radio-group": () => (
    <div className="space-y-2 text-xs">
      {["Default", "Comfortable", "Compact"].map((t, i) => (
        <span key={t} className="flex items-center gap-2">
          <span className={`flex size-4 items-center justify-center rounded-full border ${i === 1 ? "border-primary" : "border-base-content/40"}`}>{i === 1 && <span className="size-2 rounded-full bg-primary" />}</span>{t}
        </span>
      ))}
    </div>
  ),
  resizable: () => (
    <Surface className="flex h-24 w-52 overflow-hidden text-[11px] font-semibold">
      <div className="flex w-2/5 items-center justify-center">One</div>
      <div className="relative w-px bg-base-300"><span className="absolute left-1/2 top-1/2 h-4 w-2 -translate-x-1/2 -translate-y-1/2 rounded-sm border border-base-300 bg-base-200" /></div>
      <div className="flex flex-1 flex-col">
        <div className="flex flex-1 items-center justify-center border-b border-base-300">Two</div>
        <div className="flex flex-1 items-center justify-center">Three</div>
      </div>
    </Surface>
  ),
  "scroll-area": () => (
    <Surface className="relative h-24 w-44 overflow-hidden p-2 pr-4 text-[10px]">
      {["v1.2.0-beta", "v1.1.9", "v1.1.8", "v1.1.7", "v1.1.6"].map((t) => <p key={t} className="border-b border-base-300 py-1">{t}</p>)}
      <span className="absolute right-1 top-2 h-8 w-1 rounded-full bg-base-content/30" />
    </Surface>
  ),
  select: () => (
    <div className="w-44 space-y-1">
      <Field className="justify-between text-base-content">Banana <LuChevronDown /></Field>
      <MenuList items={["Apple", "Banana", "Blueberry"]} active={1} />
    </div>
  ),
  separator: () => (
    <div className="w-48 space-y-2 text-xs">
      <p className="font-semibold">Radix Primitives</p>
      <span className="block border-t border-base-300" />
      <div className="flex h-4 items-center gap-2 text-[11px]">Blog<span className="h-full w-px bg-base-300" />Docs<span className="h-full w-px bg-base-300" />Source</div>
    </div>
  ),
  sheet: () => (
    <Backdrop>
      <div className="absolute inset-y-0 right-0 w-28 rounded-r-lg border-l border-base-300 bg-base-100 p-2.5 space-y-2">
        <p className="text-[11px] font-semibold">Edit profile</p>
        <Bar w="w-20" /><Bar w="w-14" />
        <Field className="h-6 text-[10px]">Name</Field>
      </div>
    </Backdrop>
  ),
  sidebar: () => (
    <Surface className="flex h-28 w-52 overflow-hidden">
      <div className="w-20 space-y-1 border-r border-base-300 bg-base-200/60 p-1.5 text-[10px]">
        <span className="flex items-center gap-1 rounded bg-base-100 px-1.5 py-1 font-semibold"><LuHouse className="size-3" />Home</span>
        <span className="flex items-center gap-1 px-1.5 py-1"><LuInbox className="size-3" />Inbox</span>
        <span className="flex items-center gap-1 px-1.5 py-1"><LuSettings className="size-3" />Settings</span>
      </div>
      <div className="flex-1 space-y-2 p-2.5"><Bar w="w-20" /><Bar w="w-full" /><Bar w="w-3/4" /></div>
    </Surface>
  ),
  skeleton: () => (
    <div className="flex items-center gap-3">
      <span className="size-10 rounded-full bg-base-300" />
      <div className="space-y-2"><Bar w="w-32" h="h-3" tone="bg-base-300" /><Bar w="w-24" h="h-3" tone="bg-base-300" /></div>
    </div>
  ),
  slider: () => (
    <div className="relative h-4 w-48">
      <span className="absolute top-1/2 h-1.5 w-full -translate-y-1/2 rounded-full bg-base-300" />
      <span className="absolute top-1/2 h-1.5 w-3/5 -translate-y-1/2 rounded-full bg-primary" />
      <span className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-base-100" style={{ left: "60%" }} />
    </div>
  ),
  spinner: () => (
    <div className="flex items-center gap-2 text-xs">
      <span className="size-5 rounded-full border-2 border-base-300 border-t-primary" />Loading…
    </div>
  ),
  switch: () => (
    <div className="space-y-2 text-xs">
      <span className="flex items-center gap-2"><span className="flex h-5 w-9 items-center justify-end rounded-full bg-primary p-0.5"><span className="size-4 rounded-full bg-primary-content" /></span>Airplane mode</span>
      <span className="flex items-center gap-2"><span className="flex h-5 w-9 items-center rounded-full bg-base-300 p-0.5"><span className="size-4 rounded-full bg-base-100" /></span>Wi-Fi</span>
    </div>
  ),
  table: () => (
    <div className="w-52 text-[10px]">
      {[["Invoice", "Status", "Amount"], ["INV001", "Paid", "$250"], ["INV002", "Pending", "$150"], ["INV003", "Unpaid", "$350"]].map((row, i) => (
        <div key={i} className={`grid grid-cols-3 border-b border-base-300 py-1 ${i === 0 ? "font-semibold text-base-content/70" : ""}`}>
          {row.map((c, j) => <span key={j} className={j === 2 ? "text-right" : ""}>{c}</span>)}
        </div>
      ))}
    </div>
  ),
  tabs: () => (
    <div className="w-52 space-y-2">
      <div className="grid grid-cols-2 rounded-md bg-base-200 p-1 text-[11px] font-semibold">
        <span className="rounded bg-base-100 py-1 text-center shadow-sm">Account</span>
        <span className="py-1 text-center text-base-content/60">Password</span>
      </div>
      <Surface className="p-2.5 space-y-1.5"><Bar w="w-20" /><Field className="h-6 text-[10px]">Ali Hamza</Field></Surface>
    </div>
  ),
  textarea: () => (
    <div className="w-48 rounded-md border border-base-300 bg-base-100 p-2.5 h-20 text-xs text-base-content/60">Type your message here…</div>
  ),
  toast: () => (
    <div className="relative h-full w-full">
      <Surface className="absolute bottom-2 right-2 flex w-48 items-start gap-2 p-2.5">
        <div className="flex-1 space-y-1"><p className="text-xs font-semibold">Event created</p><p className="text-[10px] text-base-content/60">Sunday, Dec 03 at 9:00</p></div>
        <Btn variant="outline" className="h-6 px-2 text-[10px]">Undo</Btn>
      </Surface>
    </div>
  ),
  toggle: () => (
    <div className="flex gap-2">
      <span className="flex size-8 items-center justify-center rounded-md bg-base-300"><LuBold /></span>
      <span className="flex size-8 items-center justify-center rounded-md"><LuItalic /></span>
    </div>
  ),
  "toggle-group": () => (
    <div className="flex rounded-md border border-base-300 bg-base-100 p-0.5">
      <span className="flex size-8 items-center justify-center rounded bg-base-300"><LuBold /></span>
      <span className="flex size-8 items-center justify-center rounded"><LuItalic /></span>
      <span className="flex size-8 items-center justify-center rounded bg-base-300"><LuUnderline /></span>
    </div>
  ),
  tooltip: () => (
    <div className="flex flex-col items-center">
      <span className="rounded-md bg-base-content px-2 py-1 text-[11px] text-base-100">Add to library</span>
      <span className="size-2 -mt-1 rotate-45 bg-base-content" />
      <Btn variant="outline" className="mt-1.5"><LuMail />Hover</Btn>
    </div>
  ),
};

const ElementPreview = ({ slug }) => {
  const Preview = previews[slug];
  return Preview ? <Preview /> : null;
};

ElementPreview.propTypes = { slug: PropTypes.string.isRequired };

export default ElementPreview;
