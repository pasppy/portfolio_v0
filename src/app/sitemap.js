import data from "@/data.json";
import { getSiteUrl } from "@/lib/site";

export default function sitemap() {
  const baseUrl = getSiteUrl();
  const lastModified = new Date();

  const projectImages = (data.projects || [])
    .map((project) => project.preview)
    .filter(Boolean)
    .map((path) => `${baseUrl}${path}`);

  const workImages = (data.works || [])
    .map((work) => work.preview)
    .filter(Boolean)
    .map((path) => `${baseUrl}${path}`);

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      images: [...workImages, ...projectImages.slice(0, 4)],
    },
    {
      url: `${baseUrl}/projects`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      images: projectImages,
    },
  ];
}
