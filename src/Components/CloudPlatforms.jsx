import { useEffect, useMemo, useState } from "react";
import { LuSearch, LuCloud, LuGlobe, LuBuilding2, LuServer, LuShieldCheck, LuRocket, LuZap, LuLayers, LuDatabase, LuHardDrive, LuCpu, LuTriangleAlert } from "react-icons/lu";
import platforms, { types, closed } from "../Data/CloudPlatforms.js";
import useSEO from "./Hooks/useSEO";

const PAGE_URL = "https://codes-sphere.vercel.app/cloud-platforms";

// Icon and colour per type, so cards of the same type read as a set
const typeStyle = {
  Hyperscaler: { Icon: LuCloud, tile: "bg-primary/10 text-primary" },
  "Regional Giant": { Icon: LuGlobe, tile: "bg-error/10 text-error" },
  "Enterprise Platform": { Icon: LuBuilding2, tile: "bg-base-content/10 text-base-content/80" },
  "Developer Cloud": { Icon: LuServer, tile: "bg-info/10 text-info" },
  "European & Sovereign": { Icon: LuShieldCheck, tile: "bg-secondary/10 text-secondary" },
  "App Platform (PaaS)": { Icon: LuRocket, tile: "bg-accent/10 text-accent" },
  "Frontend & Edge": { Icon: LuZap, tile: "bg-warning/15 text-warning" },
  "Backend-as-a-Service": { Icon: LuLayers, tile: "bg-success/10 text-success" },
  "Data & Database": { Icon: LuDatabase, tile: "bg-info/10 text-info" },
  Storage: { Icon: LuHardDrive, tile: "bg-base-content/10 text-base-content/80" },
  "GPU & AI Cloud": { Icon: LuCpu, tile: "bg-primary/10 text-primary" },
};

const chip = (active) =>
  `px-3 py-1.5 text-xs font-semibold rounded-full border ${active
    ? "border-primary bg-primary text-primary-content"
    : "border-base-content/15 text-base-content/80 hover:border-base-content/40"
  }`;

const CloudPlatforms = () => {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");

  useSEO({
    title: "Cloud Platforms List: AWS, Azure, Google Cloud & 60+ More | CodeSphere",
    description: `${platforms.length} cloud platforms, from AWS, Azure and Google Cloud to DigitalOcean, Vercel, Supabase and GPU clouds like CoreWeave, with what each is best for.`,
    keywords: "cloud platforms, cloud providers list, aws alternatives, heroku alternatives, gpu cloud providers, european cloud providers, paas, baas, hyperscaler",
    canonical: PAGE_URL,
    og: {
      title: "Cloud Platforms | CodeSphere",
      description: "Every major cloud platform, from hyperscalers to app hosts and GPU clouds, with what each is best for.",
      url: PAGE_URL,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Cloud Platforms | CodeSphere",
      description: "Every major cloud platform, from hyperscalers to app hosts and GPU clouds, with what each is best for.",
    },
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return platforms.filter((p) => {
      if (type !== "All" && p.type !== type) return false;
      if (!q) return true;
      return [p.name, p.aka, p.brief, p.bestFor].join(" ").toLowerCase().includes(q);
    });
  }, [query, type]);

  return (
    <div className="relative max-w-full min-h-screen bg-base-100" data-page-context={JSON.stringify(platforms)}>
      <div className="px-4 py-12 mx-auto max-w-6xl md:px-12">
        <div className="pt-4 mb-10 space-y-4 text-center">
          <h1 className="text-4xl heading md:text-7xl">Cloud Platforms</h1>
          <p className="max-w-2xl mx-auto text-sm font-medium leading-relaxed text-base-content/75 md:text-lg">
            {platforms.length} cloud platforms, from the big three to app hosts, backends and GPU clouds, and what each one is best for.
          </p>
        </div>

        <div className="flex flex-col gap-3 mb-8">
          <label className="flex items-center gap-2 px-3 py-2 border rounded-full md:w-72 border-base-content/15 bg-base-200/40">
            <LuSearch className="size-4 text-base-content/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search platforms or uses…"
              className="w-full text-sm bg-transparent outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by type">
            {types.map((t) => (
              <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={chip(type === t)}>
                {t}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="py-20 text-center text-base-content/60">Nothing matches “{query}”.</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p) => {
              const { Icon, tile } = typeStyle[p.type];
              return (
                <li key={p.slug} className="flex flex-col p-6 border rounded-2xl border-base-content/15 bg-base-100">
                  <div className="flex items-start gap-3.5">
                    <span className={`flex items-center justify-center shrink-0 rounded-xl size-11 ${tile}`} aria-hidden="true">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-base font-bold leading-snug tracking-tight text-base-content text-balance">{p.name}</h2>
                      <p className="mt-0.5 text-xs font-medium text-base-content/55">
                        {p.aka && <span className="font-semibold text-base-content/80">{p.aka} · </span>}
                        {p.type}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-base-content/70 text-pretty">{p.brief}</p>
                  <p className="pt-4 mt-4 text-sm leading-relaxed border-t border-dashed border-base-content/15 text-base-content">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-base-content/60">Best for</span>
                    {p.bestFor}
                  </p>
                  {p.note && (
                    <p className="flex gap-2 p-3 mt-4 text-xs leading-relaxed rounded-xl bg-warning/10 text-base-content">
                      <LuTriangleAlert className="mt-0.5 shrink-0 size-4 text-warning" aria-hidden="true" />
                      {p.note}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}

        <p className="mt-10 text-xs text-center text-base-content/55">
          Recently closed and not listed: {closed.map((c) => `${c.name} (${c.detail})`).join(", ")}.
        </p>
      </div>
    </div>
  );
};

export default CloudPlatforms;
