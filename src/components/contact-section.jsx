"use client";

import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { useState } from "react";
import MagneticWrap from "./magnetic-button";
import Reveal from "./reveal";
import { resume_link } from "@/data.json";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("nayedul05@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:nayedul05@gmail.com";
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-editorial">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface-elevated p-8 sm:p-12 lg:p-16">
            <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div className="space-y-6">
                <p className="font-mono text-xs uppercase tracking-widest text-volt">
                  Get In Touch
                </p>
                <h2
                  className="font-heading font-bold tracking-tight text-foreground leading-[1.02]"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.75rem)" }}
                >
                  Let&apos;s build something meaningful.
                </h2>
                <p className="max-w-xl text-base text-muted-foreground leading-relaxed">
                  If you have an engineering role, a product idea, or just want
                  to talk systems and web craft — drop a message.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <MagneticWrap>
                    <a
                      href="mailto:nayedul05@gmail.com?subject=Hiring%20Inquiry&body=Hi%20Nayedul%2C%0A%0AI%20came%20across%20your%20work%20and%20would%20like%20to%20discuss%20a%20potential%20opportunity.%0A%0APlease%20let%20me%20know%20your%20availability.%0A%0AThanks"
                      className="inline-flex items-center gap-2 rounded-md bg-volt px-6 py-3.5 text-sm font-semibold text-volt-foreground transition-transform active:scale-[0.98] min-h-11"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                      Hire Me
                    </a>
                  </MagneticWrap>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3.5 font-mono text-xs text-foreground transition-colors hover:border-volt hover:text-volt cursor-pointer min-h-11"
                    aria-label="Copy email address nayedul05@gmail.com"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="size-4 text-volt"
                          aria-hidden="true"
                        />
                        Copied nayedul05@gmail.com
                      </>
                    ) : (
                      <>
                        <Copy className="size-4" aria-hidden="true" />
                        nayedul05@gmail.com
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Direct Channels */}
              <div className="grid grid-cols-2 gap-6 border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div className="space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Socials
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    <li>
                      <a
                        href="https://github.com/pasppy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-foreground hover:text-volt transition-colors py-0.5"
                      >
                        GitHub
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://www.linkedin.com/in/pasppy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-foreground hover:text-volt transition-colors py-0.5"
                      >
                        LinkedIn
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </li>
                    <li>
                      <a
                        href="mailto:nayedul05@gmail.com"
                        className="inline-flex items-center gap-1.5 text-foreground hover:text-volt transition-colors py-0.5"
                      >
                        Email
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Documents
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    <li>
                      <a
                        href={resume_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-foreground hover:text-volt transition-colors py-0.5"
                      >
                        Resume (PDF)
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
