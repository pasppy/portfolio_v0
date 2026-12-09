import ProjectsArchive from "@/components/projects-archive";
import data from "@/data.json";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Projects | Nayedul Alam",
  description:
    "Complete archive of web applications, backend APIs, and experiments built by Nayedul Alam.",
};

export default function ProjectsPage() {
  const { projects } = data;

  return (
    <section className="py-14 sm:py-20">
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
