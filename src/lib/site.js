const DEFAULT_SITE_URL = "https://pasppy.vercel.app";

export function getSiteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "") ||
    DEFAULT_SITE_URL;

  return raw.replace(/\/+$/, "");
}

export const SITE_CONFIG = {
  name: "Nayedul Alam",
  handle: "pasppy",
  title: "Nayedul Alam — Web Developer & Systems Builder",
  description:
    "Portfolio of Nayedul Alam (pasppy) — Computer Science student and Web Developer in India building production web applications with React, Next.js, Node.js, and Supabase.",
  email: "nayedul05@gmail.com",
  github: "https://github.com/pasppy",
  linkedin: "https://www.linkedin.com/in/pasppy/",
  location: "India",
  locale: "en_US",
  skills: [
    "React.js",
    "Next.js",
    "JavaScript",
    "Node.js",
    "Express.js",
    "Supabase",
    "MongoDB",
    "Tailwind CSS",
    "Shadcn UI",
    "REST APIs",
    "Core Web Vitals",
    "Full-Stack Web Development",
  ],
};
