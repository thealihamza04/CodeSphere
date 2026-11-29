import { useEffect, useMemo, useState } from "react";
import { LuSearch, LuMegaphone, LuWallet, LuUsers, LuMessagesSquare, LuHeadphones, LuShieldCheck, LuTruck, LuCode, LuScale } from "react-icons/lu";
import software, { departments, sizes } from "../Data/BusinessSoftware.js";
import useSEO from "./Hooks/useSEO";

const PAGE_URL = "https://codes-sphere.vercel.app/business-software";

// Icon and colour per department, so cards from the same team read as a set
const departmentStyle = {
  "Sales & Marketing": { Icon: LuMegaphone, tile: "bg-secondary/10 text-secondary", dot: "bg-secondary" },
  Finance: { Icon: LuWallet, tile: "bg-success/10 text-success", dot: "bg-success" },
  HR: { Icon: LuUsers, tile: "bg-warning/15 text-warning", dot: "bg-warning" },
  Collaboration: { Icon: LuMessagesSquare, tile: "bg-info/10 text-info", dot: "bg-info" },
  "Customer Service": { Icon: LuHeadphones, tile: "bg-accent/10 text-accent", dot: "bg-accent" },
  "IT & Security": { Icon: LuShieldCheck, tile: "bg-error/10 text-error", dot: "bg-error" },
  Operations: { Icon: LuTruck, tile: "bg-primary/10 text-primary", dot: "bg-primary" },
  Engineering: { Icon: LuCode, tile: "bg-primary/10 text-primary", dot: "bg-primary" },
  Legal: { Icon: LuScale, tile: "bg-base-content/10 text-base-content/80", dot: "bg-base-content/70" },
};

// Dot on the size rail grows with the company: 6px small, 9px medium, 12px large
const dotSize = { small: 6, medium: 9, large: 12 };

const chip = (active) =>
  `px-3 py-1.5 text-xs font-semibold rounded-full border ${active
    ? "border-primary bg-primary text-primary-content"
    : "border-base-content/15 text-base-content/80 hover:border-base-content/40"
  }`;

const BusinessSoftware = () => {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [size, setSize] = useState("all");

  useSEO({
    title: "Business Software by Company Size | CodeSphere",
    description: `${software.length} kinds of software companies run on, from CRM and ERP to HR and security, with the tools small, medium and large companies pick.`,
    keywords: "business software, crm, erp, hris, payroll software, itsm, enterprise software, software for small business, saas tools companies use",
    canonical: PAGE_URL,
    og: {
      title: "Business Software by Company Size | CodeSphere",
      description: "CRM, ERP, HR, finance, IT and more, with the tools small, medium and large companies use.",
      url: PAGE_URL,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Business Software by Company Size | CodeSphere",
      description: "CRM, ERP, HR, finance, IT and more, with the tools small, medium and large companies use.",
    },
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const shownSizes = size === "all" ? sizes : sizes.filter((s) => s.key === size);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return software.filter((item) => {
      if (department !== "All" && item.department !== department) return false;
      if (!q) return true;
      const tools = [...item.small, ...item.medium, ...item.large].join(" ");
      return [item.short, item.name, item.brief, tools].join(" ").toLowerCase().includes(q);
    });
  }, [query, department]);

  return (
    <div className="relative max-w-full min-h-screen bg-base-100" data-page-context={JSON.stringify(software)}>
      <div className="px-4 py-12 mx-auto max-w-6xl md:px-12">
        <div className="pt-4 mb-10 space-y-4 text-center">
          <h1 className="text-4xl heading md:text-7xl">Business Software</h1>
          <p className="max-w-2xl mx-auto text-sm font-medium leading-relaxed text-base-content/75 md:text-lg">
            {software.length} kinds of software companies run on, and the tools small, medium and large companies usually pick.
          </p>
        </div>

        <div className="flex flex-col gap-3 mb-4 md:flex-row md:items-center md:justify-between">
          <label className="flex items-center gap-2 px-3 py-2 border rounded-full md:w-72 border-base-content/15 bg-base-200/40">
            <LuSearch className="size-4 text-base-content/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search software or tools…"
              className="w-full text-sm bg-transparent outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by company size">
            <button type="button" aria-pressed={size === "all"} onClick={() => setSize("all")} className={chip(size === "all")}>
              All sizes
            </button>
            {sizes.map((s) => (
              <button key={s.key} type="button" aria-pressed={size === s.key} onClick={() => setSize(s.key)} className={chip(size === s.key)}>
                {s.label} <span className="font-normal opacity-75">· {s.people}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-8" role="group" aria-label="Filter by department">
          {departments.map((d) => (
            <button key={d} type="button" aria-pressed={department === d} onClick={() => setDepartment(d)} className={chip(department === d)}>
              {d}
            </button>
          ))}
        </div>

        {visible.length === 0 ? (
          <p className="py-20 text-center text-base-content/60">Nothing matches “{query}”.</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => {
              const { Icon, tile, dot } = departmentStyle[item.department];
              return (
                <li key={item.slug} className="flex flex-col p-6 border rounded-2xl border-base-content/15 bg-base-100">
                  <div className="flex items-start gap-3.5">
                    <span className={`flex items-center justify-center shrink-0 rounded-xl size-11 ${tile}`} aria-hidden="true">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-base font-bold leading-snug tracking-tight text-base-content text-balance">{item.name}</h2>
                      <p className="mt-0.5 text-xs font-medium text-base-content/55">
                        {item.short && <span className="font-semibold text-base-content/80">{item.short} · </span>}
                        {item.department}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-base-content/70 text-pretty">{item.brief}</p>
                  <dl className="flex flex-col gap-4 pt-5 mt-5 border-t border-dashed border-base-content/15">
                    {shownSizes.map((s, i) => (
                      <div key={s.key} className="relative grid grid-cols-[12px_1fr] gap-3">
                        {/* Rail segment from this dot down to the next one (gap-4 + half a label line) */}
                        {i < shownSizes.length - 1 && <span className="absolute left-[5.5px] top-2 -bottom-6 w-px bg-base-content/15" aria-hidden="true" />}
                        <span className="relative flex items-center justify-center h-4" aria-hidden="true">
                          <span className={`rounded-full ring-4 ring-base-100 ${dot}`} style={{ width: dotSize[s.key], height: dotSize[s.key] }} />
                        </span>
                        <div className="min-w-0">
                          <dt className="text-[11px] font-semibold uppercase tracking-wider leading-4 text-base-content/60">
                            {s.label}
                            <span className="ml-1.5 font-medium normal-case tracking-normal text-base-content/40">{s.people}</span>
                          </dt>
                          <dd className="mt-1 text-sm leading-relaxed text-base-content">
                            {item[s.key].map((tool, t) => (
                              <span key={tool}>
                                {t > 0 && <span className="text-base-content/30" aria-hidden="true"> · </span>}
                                {/* Keep names whole, but let very long ones wrap rather than overflow the card */}
                                <span className={tool.length <= 28 ? "whitespace-nowrap" : undefined}>{tool}</span>
                                {t < item[s.key].length - 1 && <span className="sr-only">,</span>}
                              </span>
                            ))}
                          </dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default BusinessSoftware;
