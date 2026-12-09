"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { resume_link } from "@/data.json";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0 });
  };

  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="container-editorial py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-heading text-base font-semibold text-foreground">
            Nayedul Alam{" "}
            <span className="font-mono text-xs text-muted-foreground font-normal">
              / pasppy
            </span>
          </p>
          <p className="text-xs text-muted-foreground">
            Built with Next.js &amp; Tailwind CSS. &copy; 2026 Nayedul Alam.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
          <Link
            href="/"
            className="hover:text-foreground transition-colors py-1"
          >
            Index
          </Link>
          <Link
            href="/projects"
            className="hover:text-foreground transition-colors py-1"
          >
            Projects
          </Link>
          <a
            href="https://github.com/pasppy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors py-1"
          >
            GitHub
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/pasppy/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors py-1"
          >
            LinkedIn
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
          <a
            href={resume_link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors py-1"
          >
            Resume
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-3 py-1.5 text-foreground hover:border-volt hover:text-volt transition-colors cursor-pointer"
          >
            Top
            <ArrowUp className="size-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
