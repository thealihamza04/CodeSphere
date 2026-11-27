import charts, { categories } from "../Data/ChartTypes.js";
import ChartPreview from "./ChartTypes/Previews.jsx";
import PreviewGallery from "./common/PreviewGallery.jsx";

const PAGE_URL = "https://codes-sphere.vercel.app/charts";

const ChartTypes = () => (
  <PreviewGallery
    items={charts}
    categories={categories}
    renderPreview={(slug) => <ChartPreview slug={slug} />}
    title="Chart Types"
    intro={`${charts.length} kinds of charts and graphs, each with a preview, what it shows and when to use it.`}
    searchPlaceholder="Search charts…"
    extraField={{ key: "bestFor", label: "Best for" }}
    seoConfig={{
      title: "Chart Types Gallery | CodeSphere",
      description: `A visual guide to ${charts.length} chart and graph types, from line and bar to sankey and candlestick, with when to use each.`,
      keywords: "chart types, types of graphs, data visualization, bar chart, line chart, pie chart, scatter plot, heatmap, sankey diagram, which chart to use",
      canonical: PAGE_URL,
      og: {
        title: "Chart Types Gallery | CodeSphere",
        description: "Every common chart and graph type with a preview and when to use it.",
        url: PAGE_URL,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Chart Types Gallery | CodeSphere",
        description: "Every common chart and graph type with a preview and when to use it.",
      },
    }}
  />
);

export default ChartTypes;
