"use client";

import { ArrowUpRight, Code2, Hash, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { resume_link } from "@/data.json";

const ROUTE_LINKS = [
  { href: "/", label: "Index" },
  { href: "/projects", label: "Projects" },
];

const SECTION_LINKS = [
  { href: "/#work-experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const html = document.documentElement;
    if (mobileOpen) {
      html.classList.add("overflow-hidden");
    } else {
      html.classList.remove("overflow-hidden");
    }
    return () => html.classList.remove("overflow-hidden");
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    let rafId = null;
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 20);
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
      rafId = null;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
          scrolled
            ? "bg-background/90 backdrop-blur-md border-border"
            : "bg-background/70 backdrop-blur-sm border-transparent"
        }`}
      >
        <div className="container-editorial flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 text-foreground min-h-11 px-1"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-md border border-border bg-surface-elevated transition-colors group-hover:border-volt group-hover:text-volt">
              <Code2 className="size-4" aria-hidden="true" />
            </span>
            <span className="font-heading text-lg font-bold tracking-tight">
              pasppy
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
              <span
                className="size-1.5 rounded-full bg-volt animate-pulse-dot"
                aria-hidden="true"
              />
              Open to work
            </span>
          </Link>

          {/* Desktop Navigation: Routes separated from Page Sections */}
          <div className="hidden md:flex items-center gap-4">
            <nav aria-label="Pages" className="flex items-center gap-1">
              {ROUTE_LINKS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors rounded-md min-h-10 inline-flex items-center ${
                      isActive
                        ? "text-foreground bg-surface-elevated"
                        : "text-muted-foreground hover:text-foreground hover:bg-surface/70"
                    }`}
                  >
                    {isActive && (
                      <span
                        className="mr-2 size-1.5 rounded-full bg-volt"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <span className="h-4 w-px bg-border" aria-hidden="true" />

            <nav aria-label="On this page" className="flex items-center gap-1">
              {SECTION_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 font-mono text-xs text-muted-foreground transition-colors rounded-md hover:text-volt min-h-9"
                >
                  <Hash className="size-3 text-muted-foreground/70" aria-hidden="true" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={resume_link}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-3.5 py-2 text-xs font-mono uppercase tracking-wider text-foreground transition-colors hover:border-volt hover:text-volt min-h-10"
            >
              Resume
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted
                  ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`
                  : "Toggle color theme"
              }
              className="inline-flex size-10 items-center justify-center rounded-md border border-border bg-surface-elevated text-foreground transition-colors hover:border-volt hover:text-volt cursor-pointer"
            >
              {mounted ? (
                resolvedTheme === "dark" ? (
                  <Sun className="size-4" aria-hidden="true" />
                ) : (
                  <Moon className="size-4" aria-hidden="true" />
                )
              ) : (
                <span className="size-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex size-10 items-center justify-center rounded-md border border-border bg-surface-elevated text-foreground transition-colors hover:border-volt cursor-pointer"
            >
              {mobileOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent overflow-hidden"
        >
          <div
            className="h-full bg-volt origin-left transition-transform duration-75"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 top-16 z-30 md:hidden bg-background/98 backdrop-blur-lg transition-all duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto translate-y-0 visible"
            : "opacity-0 pointer-events-none -translate-y-3 invisible"
        }`}
      >
        <nav
          aria-label="Mobile"
          className="container-editorial flex flex-col justify-between h-full py-8 overflow-y-auto"
        >
          <div className="space-y-8">
            {/* Pages Group */}
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Pages
              </p>
              <div className="flex flex-col divide-y divide-border border-y border-border">
                {ROUTE_LINKS.map((item, index) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-center justify-between py-4 text-2xl font-heading font-semibold text-foreground transition-colors hover:text-volt"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-xs text-muted-foreground">
                          0{index + 1}
                        </span>
                        <span className={isActive ? "text-volt" : ""}>
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-volt"
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Sections Group */}
            <div className="space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                On Index Page
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {SECTION_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface-elevated px-4 py-2.5 font-mono text-xs text-foreground transition-colors hover:border-volt hover:text-volt min-h-10"
                  >
                    <Hash className="size-3.5 text-volt" aria-hidden="true" />
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col gap-4">
            <a
              href={resume_link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-volt text-volt-foreground px-5 py-3.5 text-sm font-semibold min-h-11"
            >
              View Resume
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
              <span>Nayedul Alam · India</span>
              <a
                href="mailto:nayedul05@gmail.com"
                className="underline underline-offset-4 hover:text-foreground"
              >
                nayedul05@gmail.com
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
