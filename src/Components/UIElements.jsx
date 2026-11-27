import elements, { categories } from "../Data/UIElements.js";
import ElementPreview from "./UIElements/Previews.jsx";
import PreviewGallery from "./common/PreviewGallery.jsx";

const PAGE_URL = "https://codes-sphere.vercel.app/ui-elements";

const UIElements = () => (
  <PreviewGallery
    items={elements}
    categories={categories}
    renderPreview={(slug) => <ElementPreview slug={slug} />}
    title="UI Elements"
    intro={`${elements.length} building blocks of every interface, each with a preview and what it's for.`}
    searchPlaceholder="Search elements…"
    seoConfig={{
      title: "UI Elements Gallery | CodeSphere",
      description: `A visual gallery of ${elements.length} UI elements, from accordion to tooltip, each with a preview and a one-line explanation.`,
      keywords: "ui elements, ui components list, component gallery, button, dialog, dropdown, tooltip, shadcn components",
      canonical: PAGE_URL,
      og: {
        title: "UI Elements Gallery | CodeSphere",
        description: "Every common UI element with a visual preview and a one-line explanation.",
        url: PAGE_URL,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "UI Elements Gallery | CodeSphere",
        description: "Every common UI element with a visual preview and a one-line explanation.",
      },
    }}
  />
);

export default UIElements;
