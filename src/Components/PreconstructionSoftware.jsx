import { useEffect, useMemo, useState } from "react";
import { LuSearch, LuPencilRuler, LuCalculator, LuCalendarRange, LuGavel, LuUsers, LuMap } from "react-icons/lu";
import categories, { phases } from "../Data/PreconstructionSoftware.js";
import useSEO from "./Hooks/useSEO";

const PAGE_URL = "https://codes-sphere.vercel.app/preconstruction-software";

// Icon and colour per phase, so cards from the same phase read as a set
const phaseStyle = {
  "Design & BIM": { Icon: LuPencilRuler, tile: "bg-primary/10 text-primary" },
  Estimating: { Icon: LuCalculator, tile: "bg-success/10 text-success" },
  Planning: { Icon: LuCalendarRange, tile: "bg-info/10 text-info" },
  Bidding: { Icon: LuGavel, tile: "bg-warning/15 text-warning" },
  Collaboration: { Icon: LuUsers, tile: "bg-secondary/10 text-secondary" },
  Site: { Icon: LuMap, tile: "bg-accent/10 text-accent" },
};

const toolCount = new Set(categories.flatMap((c) => c.tools)).size;

const chip = (active) =>
  `px-3 py-1.5 text-xs font-semibold rounded-full border ${active
    ? "border-primary bg-primary text-primary-content"
    : "border-base-content/15 text-base-content/80 hover:border-base-content/40"
  }`;

const PreconstructionSoftware = () => {
  const [query, setQuery] = useState("");
  const [phase, setPhase] = useState("All");

  useSEO({
    title: "Preconstruction Software: Estimating, Takeoff, BIM & Scheduling | CodeSphere",
    description: `${toolCount} software tools used in construction preconstruction, across ${categories.length} categories: BIM, takeoff, estimating, scheduling, bid management and site analysis.`,
    keywords: "preconstruction software, construction estimating software, quantity takeoff software, bim software, construction scheduling software, bid management software, primavera p6, bluebeam, revit, procore",
    canonical: PAGE_URL,
    og: {
      title: "Preconstruction Software | CodeSphere",
      description: "Every kind of software used before construction starts, from Revit and Bluebeam to Primavera P6 and BuildingConnected.",
      url: PAGE_URL,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Preconstruction Software | CodeSphere",
      description: "Every kind of software used before construction starts, from Revit and Bluebeam to Primavera P6 and BuildingConnected.",
    },
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories.filter((c) => {
      if (phase !== "All" && c.phase !== phase) return false;
      if (!q) return true;
      return [c.name, c.brief, c.users, c.tools.join(" ")].join(" ").toLowerCase().includes(q);
    });
  }, [query, phase]);

  return (
    <div className="relative max-w-full min-h-screen bg-base-100" data-page-context={JSON.stringify(categories)}>
      <div className="px-4 py-12 mx-auto max-w-6xl md:px-12">
        <div className="pt-4 mb-10 space-y-4 text-center">
          <h1 className="text-4xl heading md:text-7xl">Preconstruction Software</h1>
          <p className="max-w-2xl mx-auto text-sm font-medium leading-relaxed text-base-content/75 md:text-lg">
            {toolCount} tools used before ground is broken, across {categories.length} jobs: design and BIM, takeoff and estimating, scheduling, bidding and site analysis.
          </p>
        </div>

        <div className="flex flex-col gap-3 mb-8 md:flex-row md:items-center md:justify-between">
          <label className="flex items-center gap-2 px-3 py-2 border rounded-full md:w-72 border-base-content/15 bg-base-200/40">
            <LuSearch className="size-4 text-base-content/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search software or tasks…"
              className="w-full text-sm bg-transparent outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by phase">
            {phases.map((p) => (
              <button key={p} type="button" aria-pressed={phase === p} onClick={() => setPhase(p)} className={chip(phase === p)}>
                {p}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="py-20 text-center text-base-content/60">Nothing matches “{query}”.</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((c) => {
              const { Icon, tile } = phaseStyle[c.phase];
              return (
                <li key={c.slug} className="flex flex-col p-6 border rounded-2xl border-base-content/15 bg-base-100">
                  <div className="flex items-start gap-3.5">
                    <span className={`flex items-center justify-center shrink-0 rounded-xl size-11 ${tile}`} aria-hidden="true">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-base font-bold leading-snug tracking-tight text-base-content text-balance">{c.name}</h2>
                      <p className="mt-0.5 text-xs font-medium text-base-content/55">{c.phase}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-base-content/70 text-pretty">{c.brief}</p>
                  <p className="mt-3 text-xs leading-relaxed text-base-content/60">
                    <span className="font-semibold text-base-content/80">Used by: </span>
                    {c.users}
                  </p>
                  <ul className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-dashed border-base-content/15" aria-label={`${c.name} tools`}>
                    {c.tools.map((tool) => (
                      <li key={tool} className="px-2.5 py-1 text-xs font-medium rounded-lg bg-base-200 text-base-content">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default PreconstructionSoftware;
