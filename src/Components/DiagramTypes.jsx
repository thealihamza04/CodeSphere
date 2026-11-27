import diagrams, { categories } from "../Data/DiagramTypes.js";
import DiagramPreview from "./DiagramTypes/Previews.jsx";
import PreviewGallery from "./common/PreviewGallery.jsx";

const PAGE_URL = "https://codes-sphere.vercel.app/diagrams";

const DiagramTypes = () => (
  <PreviewGallery
    items={diagrams}
    categories={categories}
    renderPreview={(slug) => <DiagramPreview slug={slug} />}
    title="Diagram Types"
    intro={`${diagrams.length} kinds of diagrams used to explain concepts, each with a preview, what it shows and when to use it.`}
    searchPlaceholder="Search diagrams…"
    extraField={{ key: "bestFor", label: "Best for" }}
    seoConfig={{
      title: "Diagram Types Gallery | CodeSphere",
      description: `A visual guide to ${diagrams.length} diagram types, from flowcharts and sequence diagrams to mind maps and fishbone diagrams, with when to use each.`,
      keywords: "diagram types, types of diagrams, flowchart, sequence diagram, er diagram, uml diagrams, mind map, venn diagram, fishbone diagram, which diagram to use",
      canonical: PAGE_URL,
      og: {
        title: "Diagram Types Gallery | CodeSphere",
        description: "Every common diagram used to explain concepts, with a preview and when to use it.",
        url: PAGE_URL,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Diagram Types Gallery | CodeSphere",
        description: "Every common diagram used to explain concepts, with a preview and when to use it.",
      },
    }}
  />
);

export default DiagramTypes;
