import data from "@/data.json";
import { getSiteUrl, SITE_CONFIG } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const baseUrl = getSiteUrl();

  const worksSection = (data.works || [])
    .map((work) => {
      const period = `${work.start_date} - ${work.end_date || "Present"}`;
      const bullets = (work.details || []).map((d) => `  - ${d}`).join("\n");
      return `- **${work.role}** at [${work.employer}](${work.website_link}) (${period}, ${work.location} · ${work.work_type})\n  - Stack: ${(work.tags || []).join(", ")}\n${bullets}`;
    })
    .join("\n");

  const projectsSection = (data.projects || [])
    .map((project) => {
      const links = [
        project.live ? `[Live](${project.live})` : null,
        project.source ? `[Source](${project.source})` : null,
      ]
        .filter(Boolean)
        .join(" | ");
      return `- **${project.title}** (${project.year}) — ${(project.tags || []).join(", ")}${links ? ` — ${links}` : ""}`;
    })
    .join("\n");

  const body = `# ${SITE_CONFIG.name} (${SITE_CONFIG.handle})

> ${SITE_CONFIG.description}

## Overview
- **Name:** ${SITE_CONFIG.name}
- **Handle:** @${SITE_CONFIG.handle}
- **Role:** Web Developer & Computer Science Student
- **Location:** ${SITE_CONFIG.location} (Open to remote & on-site engineering roles)
- **Website:** ${baseUrl}
- **Email:** ${SITE_CONFIG.email}
- **GitHub:** ${SITE_CONFIG.github}
- **LinkedIn:** ${SITE_CONFIG.linkedin}
- **Resume:** ${data.resume_link}

## Core Technical Stack
${SITE_CONFIG.skills.map((skill) => `- ${skill}`).join("\n")}

## Experience
${worksSection}

## Projects (${(data.projects || []).length} total)
${projectsSection}

## Site Pages
- [Home](${baseUrl}/): Overview, selected work, experience, capabilities, and contact.
- [Projects Archive](${baseUrl}/projects): Complete filterable archive of ${
    (data.projects || []).length
  } web applications and experiments.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
