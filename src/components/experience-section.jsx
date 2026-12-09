import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import Reveal from "./reveal";

export default function ExperienceSection({ works = [] }) {
  if (!works.length) return null;

  return (
    <section id="work-experience" className="py-20 sm:py-28 border-b border-border">
      <div className="container-editorial">
        <Reveal>
          <div className="space-y-3 pb-10 border-b border-border">
            <p className="font-mono text-xs uppercase tracking-widest text-volt">
              Experience
            </p>
            <h2
              className="font-heading font-bold tracking-tight text-foreground"
              style={{ fontSize: "clamp(1.85rem, 3.8vw, 3rem)" }}
            >
              Production engineering in the field
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 space-y-16">
          {works.map((work, idx) => (
            <Reveal key={`${work.employer}-${idx}`} delay={80}>
              <article className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                {/* Left Column: Role, Metadata & Verified Metrics */}
                <div className="space-y-8">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">
                        {work.role}
                      </h3>
                      <a
                        href={work.website_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-xs text-volt transition-colors hover:border-volt"
                      >
                        {work.employer}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="size-3.5" aria-hidden="true" />
                        {work.start_date} — {work.end_date || "Present"}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {work.location} · {work.work_type}
                      </span>
                    </div>
                  </div>

                  {/* Verified Impact Metrics from data.json */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-border bg-surface-elevated p-5">
                      <p className="font-heading text-3xl sm:text-4xl font-bold text-volt">
                        +35%
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-snug">
                        Overall performance &amp; Core Web Vitals improvement
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-surface-elevated p-5">
                      <p className="font-heading text-3xl sm:text-4xl font-bold text-foreground">
                        ~25%
                      </p>
                      <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-snug">
                        Reduction in dev overhead via reusable React system
                      </p>
                    </div>
                  </div>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-2">
                    {work.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-border bg-surface px-3 py-1 font-mono text-xs text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Engineering Details + Platform Preview */}
                <div className="space-y-6">
                  <ul className="space-y-4 border-l border-border pl-6">
                    {work.details?.map((item, detailIdx) => (
                      <li
                        key={detailIdx}
                        className="relative text-sm sm:text-base text-muted-foreground leading-relaxed"
                      >
                        <span
                          className="absolute -left-[29px] top-2.5 size-2 rounded-full bg-volt"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {work.preview && (
                    <a
                      href={work.website_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block overflow-hidden rounded-xl border border-border bg-surface-elevated transition-colors hover:border-volt/60"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-surface">
                        <img
                          src={work.preview}
                          alt={`${work.employer} web platform preview`}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex items-center justify-between px-4 py-3 border-t border-border">
                        <span className="font-mono text-xs text-muted-foreground">
                          {work.website_link}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-volt">
                          Visit Platform
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
