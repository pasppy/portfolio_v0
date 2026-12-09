"use client";

import { ArrowUpRight, Globe } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Reveal from "./reveal";

const PROJECT_DESCRIPTIONS = {
  "Expense Tracker":
    "Full-stack personal finance tracker with structured expense categorization, Supabase persistence, and a clean Shadcn interface.",
  "URL Shortner":
    "Fast link shortening service built with Next.js and Supabase for generating, storing, and redirecting compact URLs.",
  "Birthday Wisher":
    "Interactive celebratory web experience powered by custom CSS animations and vanilla JavaScript choreography.",
  Codeverse:
    "Web platform for a student coding club featuring event highlights, community identity, and responsive React components.",
};

export default function FeaturedProjects({ projects = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex] || projects[0];

  if (!projects.length) return null;

  return (
    <section
      id="featured-projects"
      className="py-20 sm:py-28 border-b border-border overflow-x-clip"
    >
      <div className="container-editorial">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-border">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-widest text-volt">
                Selected Work
              </p>
              <h2
                className="font-heading font-bold tracking-tight text-foreground"
                style={{ fontSize: "clamp(1.85rem, 3.8vw, 3rem)" }}
              >
                Shipped products &amp; experiments
              </h2>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-foreground border border-border bg-surface-elevated px-4 py-2.5 rounded-md transition-colors hover:border-volt hover:text-volt self-start sm:self-auto min-h-11"
            >
              View Full Archive ({projects.length}+)
              <ArrowUpRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Mobile & Tablet Layout (< lg): Self-contained showcase cards */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:hidden">
          {projects.map((project, idx) => {
            const description =
              project.description || PROJECT_DESCRIPTIONS[project.title] || "";

            return (
              <article
                key={project.title}
                className="min-w-0 flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface border-b border-border">
                  {project.preview && (
                    <img
                      src={project.preview}
                      alt={`${project.title} application preview`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  )}
                  <span className="absolute top-3 left-3 rounded bg-background/85 backdrop-blur-sm border border-border px-2 py-0.5 font-mono text-[11px] text-volt">
                    0{idx + 1} · {project.year}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-5 min-w-0">
                  <div className="space-y-2.5 min-w-0">
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {project.title}
                    </h3>
                    {description && (
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {description}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-border">
                    {project.source ? (
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
                      >
                        Code
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span />
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-volt px-3.5 py-2 text-xs font-semibold text-volt-foreground min-h-9"
                      >
                        <Globe className="size-3.5" aria-hidden="true" />
                        Visit Live
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop Layout (lg+): Interactive Split-Stage */}
        <div className="mt-10 hidden lg:grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
          {/* Interactive Project Index */}
          <div className="min-w-0 divide-y divide-border border-b border-border">
            {projects.map((project, idx) => {
              const isActive = idx === activeIndex;
              const description =
                project.description || PROJECT_DESCRIPTIONS[project.title] || "";

              return (
                <div
                  key={project.title}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group relative py-6 transition-colors duration-200 ${
                    isActive ? "bg-surface/60" : "hover:bg-surface/30"
                  }`}
                >
                  <div className="px-4 flex flex-col gap-3 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        onFocus={() => setActiveIndex(idx)}
                        aria-pressed={isActive}
                        className="text-left flex items-baseline gap-4 cursor-pointer flex-1 min-w-0"
                      >
                        <span
                          className={`font-mono text-xs shrink-0 transition-colors ${
                            isActive
                              ? "text-volt font-semibold"
                              : "text-muted-foreground"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <h3
                          className={`font-heading text-2xl font-semibold transition-colors truncate ${
                            isActive
                              ? "text-foreground"
                              : "text-foreground/75 group-hover:text-foreground"
                          }`}
                        >
                          {project.title}
                        </h3>
                      </button>

                      <span className="font-mono text-xs text-muted-foreground shrink-0 pt-1">
                        {project.year}
                      </span>
                    </div>

                    {description && (
                      <p className="pl-8 text-sm text-muted-foreground leading-relaxed max-w-xl">
                        {description}
                      </p>
                    )}

                    <div className="pl-8 flex flex-wrap items-center justify-between gap-4 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags?.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-border bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        {project.source && (
                          <a
                            href={project.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
                            aria-label={`${project.title} source code on GitHub`}
                          >
                            Code
                            <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </a>
                        )}
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-xs text-volt hover:underline underline-offset-4 py-1"
                            aria-label={`${project.title} live site`}
                          >
                            <Globe className="size-3.5" aria-hidden="true" />
                            Live
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sticky Live Preview Stage */}
          {activeProject && (
            <div className="min-w-0 lg:sticky lg:top-24">
              <div className="rounded-xl border border-border bg-surface-elevated overflow-hidden shadow-xl">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="size-2.5 rounded-full bg-border" />
                    <span className="size-2.5 rounded-full bg-border" />
                    <span className="size-2.5 rounded-full bg-border" />
                  </div>
                  <p className="min-w-0 flex-1 text-center truncate font-mono text-[11px] text-muted-foreground">
                    {activeProject.live || activeProject.source}
                  </p>
                  <span className="font-mono text-[11px] text-volt shrink-0">
                    {activeProject.year}
                  </span>
                </div>

                {/* Screenshot Viewport */}
                <div className="relative aspect-[16/10] w-full bg-surface overflow-hidden">
                  {activeProject.preview && (
                    <img
                      key={activeProject.preview}
                      src={activeProject.preview}
                      alt={`${activeProject.title} application preview`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out hover:scale-[1.02]"
                    />
                  )}
                </div>

                {/* Stage Footer */}
                <div className="flex items-center justify-between gap-4 border-t border-border px-5 py-4 bg-surface-elevated min-w-0">
                  <div className="min-w-0">
                    <p className="font-heading text-base font-semibold text-foreground truncate">
                      {activeProject.title}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground truncate">
                      {activeProject.tags?.join(" · ")}
                    </p>
                  </div>

                  {activeProject.live ? (
                    <a
                      href={activeProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-volt px-4 py-2 text-xs font-semibold text-volt-foreground transition-opacity hover:opacity-90 min-h-9 shrink-0"
                    >
                      Visit Live
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    activeProject.source && (
                      <a
                        href={activeProject.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border px-4 py-2 text-xs font-semibold text-foreground hover:border-volt hover:text-volt min-h-9 shrink-0"
                      >
                        View Repo
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    )
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
