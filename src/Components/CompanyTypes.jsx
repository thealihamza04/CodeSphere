import { useEffect, useMemo, useState } from "react";
import { LuSearch, LuTrendingUp, LuScale, LuTag, LuBriefcase, LuNetwork, LuLandmark, LuThumbsUp, LuTriangleAlert } from "react-icons/lu";
import companies, { groups } from "../Data/CompanyTypes.js";
import useSEO from "./Hooks/useSEO";

const PAGE_URL = "https://codes-sphere.vercel.app/company-types";

// Icon and colour per group, so cards from the same group read as a set
const groupStyle = {
  "Size & Stage": { Icon: LuTrendingUp, tile: "bg-primary/10 text-primary" },
  "Ownership & Legal": { Icon: LuScale, tile: "bg-secondary/10 text-secondary" },
  "Common Labels": { Icon: LuTag, tile: "bg-warning/15 text-warning" },
  "Business Model": { Icon: LuBriefcase, tile: "bg-info/10 text-info" },
  Structure: { Icon: LuNetwork, tile: "bg-accent/10 text-accent" },
  Sector: { Icon: LuLandmark, tile: "bg-success/10 text-success" },
};

const chip = (active) =>
  `px-3 py-1.5 text-xs font-semibold rounded-full border ${active
    ? "border-primary bg-primary text-primary-content"
    : "border-base-content/15 text-base-content/80 hover:border-base-content/40"
  }`;

const CompanyTypes = () => {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");

  useSEO({
    title: "Types of Companies: MNC, Startup, Lala Company & More | CodeSphere",
    description: `${companies.length} types of companies, from MNCs, startups and unicorns to Lala companies, software houses and NGOs, with what working at each is like.`,
    keywords: "types of companies, mnc meaning, lala company, startup vs mnc, product based vs service based company, private limited, public limited, software house, bpo",
    canonical: PAGE_URL,
    og: {
      title: "Types of Companies | CodeSphere",
      description: "MNC, startup, Lala company, software house, BPO and more, with the good and the bad of working at each.",
      url: PAGE_URL,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Types of Companies | CodeSphere",
      description: "MNC, startup, Lala company, software house, BPO and more, with the good and the bad of working at each.",
    },
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return companies.filter((c) => {
      if (group !== "All" && c.group !== group) return false;
      if (!q) return true;
      return [c.name, c.aka, c.brief, c.examples].join(" ").toLowerCase().includes(q);
    });
  }, [query, group]);

  return (
    <div className="relative max-w-full min-h-screen bg-base-100" data-page-context={JSON.stringify(companies)}>
      <div className="px-4 py-12 mx-auto max-w-6xl md:px-12">
        <div className="pt-4 mb-10 space-y-4 text-center">
          <h1 className="text-4xl heading md:text-7xl">Types of Companies</h1>
          <p className="max-w-2xl mx-auto text-sm font-medium leading-relaxed text-base-content/75 md:text-lg">
            {companies.length} kinds of companies, from MNCs and startups to the local Lala company, and what working at each is really like.
          </p>
        </div>

        <div className="flex flex-col gap-3 mb-8 md:flex-row md:items-center md:justify-between">
          <label className="flex items-center gap-2 px-3 py-2 border rounded-full md:w-72 border-base-content/15 bg-base-200/40">
            <LuSearch className="size-4 text-base-content/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search companies or examples…"
              className="w-full text-sm bg-transparent outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by group">
            {groups.map((g) => (
              <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={chip(group === g)}>
                {g}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="py-20 text-center text-base-content/60">Nothing matches “{query}”.</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((c) => {
              const { Icon, tile } = groupStyle[c.group];
              return (
                <li key={c.slug} className="flex flex-col p-6 border rounded-2xl border-base-content/15 bg-base-100">
                  <div className="flex items-start gap-3.5">
                    <span className={`flex items-center justify-center shrink-0 rounded-xl size-11 ${tile}`} aria-hidden="true">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-base font-bold leading-snug tracking-tight text-base-content text-balance">{c.name}</h2>
                      <p className="mt-0.5 text-xs font-medium text-base-content/55">
                        {c.aka && <span className="font-semibold text-base-content/80">{c.aka} · </span>}
                        {c.group}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-base-content/70 text-pretty">{c.brief}</p>
                  <p className="mt-3 text-xs leading-relaxed text-base-content/60">
                    <span className="font-semibold text-base-content/80">Examples: </span>
                    {c.examples}
                  </p>
                  <dl className="grid gap-3 pt-4 mt-4 border-t border-dashed border-base-content/15">
                    <div className="grid grid-cols-[16px_1fr] gap-2.5">
                      <LuThumbsUp className="mt-0.5 size-4 text-success" aria-hidden="true" />
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-base-content/60">Good</dt>
                        <dd className="mt-0.5 text-sm leading-relaxed text-base-content">{c.good}</dd>
                      </div>
                    </div>
                    <div className="grid grid-cols-[16px_1fr] gap-2.5">
                      <LuTriangleAlert className="mt-0.5 size-4 text-warning" aria-hidden="true" />
                      <div>
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-base-content/60">Watch out</dt>
                        <dd className="mt-0.5 text-sm leading-relaxed text-base-content">{c.watch}</dd>
                      </div>
                    </div>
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

export default CompanyTypes;
