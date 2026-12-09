"use client";

import { ArrowDownRight, ArrowUpRight, Check, Copy, Pause, Play } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import CursorSpotlight from "./cursor-spotlight";
import MagneticWrap from "./magnetic-button";
import UserImage from "./user-image";
import { resume_link } from "@/data.json";

const STACK_ITEMS = [
  "React.js",
  "Next.js",
  "JavaScript",
  "Node.js",
  "Express.js",
  "Supabase",
  "MongoDB",
  "Tailwind CSS",
  "REST APIs",
  "Vercel",
];

export default function HeroSection() {
  const [copied, setCopied] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("nayedul05@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:nayedul05@gmail.com";
    }
  };

  return (
    <section className="border-b border-border">
      <CursorSpotlight className="pt-12 pb-10 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="container-editorial">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            {/* Left: Editorial Headline & Actions */}
            <div className="space-y-8">
              <div
                className="animate-hero-rise inline-flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground"
                style={{ animationDelay: "40ms" }}
              >
                <span className="text-foreground font-medium">Nayedul Alam</span>
                <span aria-hidden="true">/</span>
                <span>He·Him</span>
                <span aria-hidden="true">/</span>
                <span>Web Developer</span>
              </div>

              <h1
                className="animate-hero-rise font-heading font-bold tracking-tight text-foreground leading-[0.98]"
                style={{
                  fontSize: "clamp(2.5rem, 6.2vw, 5.25rem)",
                  animationDelay: "110ms",
                }}
              >
                Building web systems that{" "}
                <span className="relative inline-block text-volt">
                  actually ship.
                </span>
              </h1>

              <p
                className="animate-hero-rise max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed"
                style={{ animationDelay: "180ms" }}
              >
                Computer Science student and Web Developer focused on JavaScript,
                React, Next.js, and backend architecture. I care about clean
                engineering, measurable performance, and software that gets used
                in production.
              </p>

              <div
                className="animate-hero-rise flex flex-wrap items-center gap-3.5 pt-2"
                style={{ animationDelay: "250ms" }}
              >
                <MagneticWrap>
                  <Link
                    href="/#featured-projects"
                    className="inline-flex items-center gap-2 rounded-md bg-volt px-6 py-3.5 text-sm font-semibold text-volt-foreground transition-transform active:scale-[0.98] min-h-11"
                  >
                    Explore Selected Work
                    <ArrowDownRight className="size-4" aria-hidden="true" />
                  </Link>
                </MagneticWrap>

                <MagneticWrap strength={0.16}>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-surface-elevated px-5 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-volt hover:text-volt min-h-11"
                  >
                    Contact Me
                  </Link>
                </MagneticWrap>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-md border border-border/70 bg-transparent px-4 py-3.5 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground cursor-pointer min-h-11"
                  aria-label="Copy email address nayedul05@gmail.com"
                >
                  {copied ? (
                    <>
                      <Check className="size-3.5 text-volt" aria-hidden="true" />
                      <span className="text-foreground">Copied email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" aria-hidden="true" />
                      <span>nayedul05@gmail.com</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right: Architectural Portrait Frame */}
            <div
              className="animate-hero-rise lg:justify-self-end w-full max-w-xs sm:max-w-sm lg:max-w-[300px]"
              style={{ animationDelay: "200ms" }}
            >
              <div className="group relative rounded-xl border border-border bg-surface-elevated p-3 transition-colors hover:border-volt/50">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-lg bg-surface">
                  <UserImage className="transition-transform duration-500 ease-out group-hover:scale-[1.03]" />
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div>
                    <p className="font-heading text-sm font-semibold text-foreground">
                      @pasppy
                    </p>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      Amfos · Remote, India
                    </p>
                  </div>
                  <a
                    href={resume_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded border border-border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-foreground transition-colors hover:border-volt hover:text-volt"
                  >
                    CV
                    <ArrowUpRight className="size-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CursorSpotlight>

      {/* Kinetic Stack Ticker with WCAG Pause/Play control */}
      <div className="border-t border-border bg-surface/50 py-3">
        <div className="container-editorial flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMarqueePaused((p) => !p)}
            aria-label={marqueePaused ? "Play technology ticker" : "Pause technology ticker"}
            className="shrink-0 inline-flex size-8 items-center justify-center rounded border border-border bg-surface-elevated text-muted-foreground transition-colors hover:border-volt hover:text-volt cursor-pointer"
          >
            {marqueePaused ? (
              <Play className="size-3.5" aria-hidden="true" />
            ) : (
              <Pause className="size-3.5" aria-hidden="true" />
            )}
          </button>

          <div className="relative flex-1 overflow-hidden">
            <div
              className="animate-marquee flex w-max items-center gap-8 font-mono text-xs uppercase tracking-widest text-muted-foreground"
              data-paused={marqueePaused ? "true" : "false"}
            >
              {[...STACK_ITEMS, ...STACK_ITEMS].map((tech, idx) => (
                <span key={`${tech}-${idx}`} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span className="size-1 rounded-full bg-volt/70" aria-hidden="true" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
