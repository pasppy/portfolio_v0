import CapabilitiesSection from "@/components/capabilities-section";
import ContactSection from "@/components/contact-section";
import ExperienceSection from "@/components/experience-section";
import FeaturedProjects from "@/components/featured-projects";
import HeroSection from "@/components/hero-section";
import data from "@/data.json";

export default function Home() {
  const { works, projects: allProjects } = data;
  const featuredProjects = allProjects.filter((p) => p?.display_main_page);

  return (
    <>
      <HeroSection />
      <FeaturedProjects projects={featuredProjects} />
      <ExperienceSection works={works} />
      <CapabilitiesSection />
      <ContactSection />
    </>
  );
}
