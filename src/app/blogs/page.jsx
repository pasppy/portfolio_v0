import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Writing",
  description: "Engineering notes and articles by Nayedul Alam — coming soon.",
  alternates: {
    canonical: "/blogs",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function BlogsPage() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-editorial">
        <div className="max-w-2xl space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground hover:text-volt transition-colors py-1"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to Index
          </Link>

          <p className="font-mono text-xs uppercase tracking-widest text-volt">
            Field Notes
          </p>

          <h1
            className="font-heading font-bold tracking-tight text-foreground"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
          >
            Writing is on the way.
          </h1>

          <p className="text-base text-muted-foreground leading-relaxed">
            This space will hold notes on frontend architecture, backend
            systems, and lessons from building real-world web applications.
          </p>
        </div>
      </div>
    </section>
  );
}
