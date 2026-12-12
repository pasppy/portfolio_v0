import JsonLd from "@/components/json-ld";
import ProjectsArchive from "@/components/projects-archive";
import data from "@/data.json";
import { getSiteUrl, SITE_CONFIG } from "@/lib/site";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Projects",
  description:
    "Complete archive of web applications, backend APIs, and experiments built by Nayedul Alam (pasppy) using Next.js, React, Node.js, and Supabase.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Nayedul Alam",
    description:
      "Complete archive of web applications, backend APIs, and experiments built by Nayedul Alam (pasppy).",
    url: "/projects",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Nayedul Alam",
    description:
      "Complete archive of web applications, backend APIs, and experiments built by Nayedul Alam (pasppy).",
  },
};

export default function ProjectsPage() {
  const { projects } = data;
  const siteUrl = getSiteUrl();

  const projectsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}/projects#collection`,
        url: `${siteUrl}/projects`,
        name: "Project Archive | Nayedul Alam",
        description: metadata.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        author: { "@id": `${siteUrl}/#person` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "SoftwareApplication",
              name: project.title,
              applicationCategory: "WebApplication",
              operatingSystem: "Web",
              url: project.live || project.source || `${siteUrl}/projects`,
              codeRepository: project.source || undefined,
              image: project.preview ? `${siteUrl}${project.preview}` : undefined,
              datePublished: project.year,
              keywords: project.tags?.join(", "),
              author: { "@id": `${siteUrl}/#person` },
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SITE_CONFIG.name,
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${siteUrl}/projects`,
          },
        ],
      },
    ],
  };

  return (
    <section className="py-14 sm:py-20">
      <JsonLd data={projectsJsonLd} />
      <div className="container-editorial space-y-12">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-volt transition-colors py-1"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to Index
          </Link>

          <h1
            className="font-heading font-bold tracking-tight text-foreground"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}
          >
            Project Archive
          </h1>

          <p className="max-w-2xl text-base text-muted-foreground leading-relaxed">
            Every project built so far — from full-stack Next.js and Supabase
            applications to backend services and vanilla JavaScript experiments.
          </p>
        </div>

        <ProjectsArchive projects={projects} />
      </div>
    </section>
  );
}
