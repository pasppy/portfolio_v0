import CapabilitiesSection from "@/components/capabilities-section";
import ContactSection from "@/components/contact-section";
import ExperienceSection from "@/components/experience-section";
import FeaturedProjects from "@/components/featured-projects";
import HeroSection from "@/components/hero-section";
import JsonLd from "@/components/json-ld";
import data from "@/data.json";
import { getSiteUrl, SITE_CONFIG } from "@/lib/site";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const { works, projects: allProjects } = data;
  const featuredProjects = allProjects.filter((p) => p?.display_main_page);
  const siteUrl = getSiteUrl();

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    url: siteUrl,
    name: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    mainEntity: { "@id": `${siteUrl}/#person` },
    hasPart: featuredProjects.map((project) => ({
      "@type": "SoftwareApplication",
      name: project.title,
      applicationCategory: "WebApplication",
      operatingSystem: "Web",
      url: project.live || project.source || siteUrl,
      codeRepository: project.source || undefined,
      image: project.preview ? `${siteUrl}${project.preview}` : undefined,
      datePublished: project.year,
      keywords: project.tags?.join(", "),
      author: { "@id": `${siteUrl}/#person` },
    })),
  };

  return (
    <>
      <JsonLd data={homeJsonLd} />
      <HeroSection />
      <FeaturedProjects projects={featuredProjects} />
      <ExperienceSection works={works} />
      <CapabilitiesSection />
      <ContactSection />
    </>
  );
}
