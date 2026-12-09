"use client";

import { ArrowUpRight, Globe, LayoutGrid, List } from "lucide-react";
import { useMemo, useState } from "react";

const FILTER_OPTIONS = [
  "All",
  "Next.js",
  "React.js",
  "Node.js",
  "Supabase",
  "Vanilla JS",
];

export default function ProjectsArchive({ projects = [] }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const filtered = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((p) =>
      p.tags?.some((t) => t.toLowerCase() === activeFilter.toLowerCase())
    );
  }, [projects, activeFilter]);

  return (
    <div className="space-y-8">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
        <div
          role="group"
          aria-label="Filter projects by technology"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isSelected}
                className={`rounded-md px-3.5 py-2 font-mono text-xs transition-colors cursor-pointer min-h-9 ${
                  isSelected
                    ? "bg-volt text-volt-foreground font-semibold"
                    : "border border-border bg-surface-elevated text-muted-foreground hover:text-foreground hover:border-foreground/30"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <span className="font-mono text-xs text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "project" : "projects"}
          </span>

          <div
            role="group"
            aria-label="Layout view"
            className="inline-flex rounded-md border border-border bg-surface-elevated p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              aria-label="Grid view"
              className={`inline-flex size-8 items-center justify-center rounded transition-colors cursor-pointer ${
                viewMode === "grid"
                  ? "bg-volt text-volt-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <LayoutGrid className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              aria-label="List view"
              className={`inline-flex size-8 items-center justify-center rounded transition-colors cursor-pointer ${
                viewMode === "list"
                  ? "bg-volt text-volt-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <List className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-surface-elevated p-12 text-center">
          <p className="font-heading text-lg font-semibold text-foreground">
            No projects match &ldquo;{activeFilter}&rdquo;
          </p>
          <button
            type="button"
            onClick={() => setActiveFilter("All")}
            className="mt-4 inline-flex items-center rounded-md bg-volt px-4 py-2 text-xs font-semibold text-volt-foreground cursor-pointer"
          >
            Reset filter
          </button>
        </div>
      ) : viewMode === "grid" ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface-elevated transition-colors hover:border-volt/60"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface border-b border-border">
                {project.preview && (
                  <img
                    src={project.preview}
                    alt={`${project.title} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-heading text-lg font-semibold text-foreground group-hover:text-volt transition-colors">
                      {project.title}
                    </h2>
                    <span className="font-mono text-xs text-muted-foreground shrink-0">
                      {project.year}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-3 border-t border-border">
                  {project.source && (
                    <a
                      href={project.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
                    >
                      Source
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-volt hover:underline underline-offset-4 py-1"
                    >
                      <Globe className="size-3.5" aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="divide-y divide-border border-y border-border">
          {filtered.map((project, idx) => (
            <article
              key={project.title}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 px-3 transition-colors hover:bg-surface/40"
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-mono text-xs text-muted-foreground shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h2 className="font-heading text-lg font-semibold text-foreground group-hover:text-volt transition-colors truncate">
                    {project.title}
                  </h2>
                  <div className="mt-1 flex flex-wrap gap-2">
                    {project.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-5 pl-8 sm:pl-0 shrink-0">
                <span className="font-mono text-xs text-muted-foreground">
                  {project.year}
                </span>
                {project.source && (
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors py-1"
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
                  >
                    Live
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
