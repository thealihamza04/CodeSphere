import devices, { categories } from "../Data/StorageDevices.js";
import StoragePreview from "./StorageDevices/Previews.jsx";
import PreviewGallery from "./common/PreviewGallery.jsx";

const PAGE_URL = "https://codes-sphere.vercel.app/storage";

const StorageDevices = () => (
  <PreviewGallery
    items={devices}
    categories={categories}
    renderPreview={(slug) => <StoragePreview slug={slug} />}
    title="Storage Devices"
    intro={`${devices.length} ways to store data, from the drive inside your laptop to a NAS on your network and storage in the cloud.`}
    searchPlaceholder="Search storage…"
    extraField={{ key: "bestFor", label: "Best for" }}
    seoConfig={{
      title: "Storage Devices Guide | CodeSphere",
      description: `A visual guide to ${devices.length} storage devices and services, from hard drives and NVMe SSDs to NAS, SAN, RAID and cloud storage, with what each is best for.`,
      keywords: "storage devices, types of storage, hdd vs ssd, nvme, network attached storage, nas, san, das, raid, tape storage, object storage, cloud storage",
      canonical: PAGE_URL,
      og: {
        title: "Storage Devices Guide | CodeSphere",
        description: "Every common storage device, from HDD and SSD to NAS and cloud, with what each is best for.",
        url: PAGE_URL,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Storage Devices Guide | CodeSphere",
        description: "Every common storage device, from HDD and SSD to NAS and cloud, with what each is best for.",
      },
    }}
  />
);

export default StorageDevices;
