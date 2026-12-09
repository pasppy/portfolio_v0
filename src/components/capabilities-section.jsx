import Reveal from "./reveal";

const CAPABILITIES = [
  {
    area: "Frontend Architecture",
    summary: "Component systems, responsive layouts, and Core Web Vitals optimization.",
    items: ["React.js", "Next.js", "JavaScript", "Tailwind CSS", "Shadcn UI"],
  },
  {
    area: "Backend & Data",
    summary: "RESTful APIs, authentication flows, and relational or document persistence.",
    items: ["Node.js", "Express.js", "REST APIs", "Auth", "Supabase", "MongoDB"],
  },
  {
    area: "Tooling & Shipping",
    summary: "Version control, API verification, and zero-downtime cloud deployments.",
    items: ["GitHub", "Vercel", "Render", "Postman"],
  },
];

const CURRENT_FOCUS = [
  "Building full-stack applications with real everyday use cases",
  "Strengthening problem-solving and algorithmic foundations through DSA",
  "Studying how scalable systems are architected in production products",
];

export default function CapabilitiesSection() {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-border">
      <div className="container-editorial">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          {/* Left: Engineering Philosophy & Current Focus */}
          <Reveal>
            <div className="space-y-10">
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-widest text-volt">
                  Approach &amp; Stack
                </p>
                <h2
                  className="font-heading font-bold tracking-tight text-foreground"
                  style={{ fontSize: "clamp(1.85rem, 3.6vw, 2.75rem)" }}
                >
                  I don&apos;t just learn tools — I use them to solve problems.
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                <p>
                  I&apos;m a Computer Science student who prefers building over
                  passive learning. Instead of chasing every new framework, I
                  focus on understanding how systems actually work — from
                  frontend interactions to backend logic and data flow.
                </p>
                <p>
                  My goal is straightforward: become an engineer who can design
                  and ship reliable, scalable systems — not just code that
                  happens to work.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface-elevated p-6 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-widest text-volt">
                  Current Focus
                </h3>
                <ul className="space-y-3">
                  {CURRENT_FOCUS.map((focus) => (
                    <li
                      key={focus}
                      className="flex items-start gap-3 text-sm text-foreground leading-relaxed"
                    >
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-volt"
                        aria-hidden="true"
                      />
                      <span>{focus}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Right: Structured Capability Matrix */}
          <Reveal delay={100}>
            <div className="divide-y divide-border border-y border-border">
              {CAPABILITIES.map((cap, idx) => (
                <div
                  key={cap.area}
                  className="group py-7 transition-colors hover:bg-surface/40 px-3 sm:px-5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-heading text-xl font-semibold text-foreground group-hover:text-volt transition-colors">
                      {cap.area}
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {cap.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cap.items.map((item) => (
                      <span
                        key={item}
                        className="rounded border border-border bg-surface-elevated px-3 py-1 font-mono text-xs text-foreground transition-colors group-hover:border-volt/40"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
