import { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { LuSearch } from "react-icons/lu";
import useSEO from "../Hooks/useSEO";

// Searchable, filterable grid of cards: a static preview, name, category and one-line brief.
const PreviewGallery = ({ items, categories, renderPreview, title, intro, seoConfig, searchPlaceholder = "Search…", extraField = null }) => {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  useSEO(seoConfig);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter(
      (item) =>
        (category === "All" || item.category === category) &&
        (!q || item.name.toLowerCase().includes(q) || item.brief.toLowerCase().includes(q))
    );
  }, [items, query, category]);

  return (
    <div className="relative max-w-full min-h-screen bg-base-100" data-page-context={JSON.stringify(items)}>
      <div className="px-4 py-12 mx-auto max-w-6xl md:px-12">
        <div className="pt-4 mb-10 space-y-4 text-center">
          <h1 className="text-4xl heading md:text-7xl">{title}</h1>
          <p className="max-w-2xl mx-auto text-sm font-medium leading-relaxed text-base-content/75 md:text-lg">{intro}</p>
        </div>

        <div className="flex flex-col gap-3 mb-8 md:flex-row md:items-center md:justify-between">
          <label className="flex items-center gap-2 px-3 py-2 border rounded-full md:w-72 border-base-content/15 bg-base-200/40">
            <LuSearch className="size-4 text-base-content/50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full text-sm bg-transparent outline-none"
            />
          </label>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-full border ${category === c
                  ? "border-primary bg-primary text-primary-content"
                  : "border-base-content/15 text-base-content/80 hover:border-base-content/40"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="py-20 text-center text-base-content/60">Nothing matches “{query}”.</p>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((item) => (
              <li key={item.slug} className="overflow-hidden border rounded-2xl border-base-content/15 bg-base-100">
                <div
                  className="flex items-center justify-center h-44 p-4 overflow-hidden border-b pointer-events-none select-none bg-base-200/60 border-base-content/15 text-base-content"
                  aria-hidden="true"
                  inert=""
                >
                  {renderPreview(item.slug)}
                </div>
                <div className="p-4 space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="text-base font-bold tracking-tight text-base-content">{item.name}</h2>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-base-content/55">{item.category}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-base-content/75">{item.brief}</p>
                  {extraField && item[extraField.key] && (
                    <p className="pt-1 text-xs leading-relaxed text-base-content/70">
                      <span className="font-semibold text-base-content/85">{extraField.label}: </span>
                      {item[extraField.key]}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

PreviewGallery.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      slug: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      category: PropTypes.string.isRequired,
      brief: PropTypes.string.isRequired,
    })
  ).isRequired,
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  renderPreview: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  intro: PropTypes.node.isRequired,
  seoConfig: PropTypes.object.isRequired,
  searchPlaceholder: PropTypes.string,
  extraField: PropTypes.shape({ key: PropTypes.string, label: PropTypes.string }),
};

export default PreviewGallery;
