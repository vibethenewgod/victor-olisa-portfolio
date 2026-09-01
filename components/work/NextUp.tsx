import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

/** The closing hand-off at the bottom of every interior page. */
export default function NextUp({
  label,
  title,
  href,
}: {
  label: string;
  title: string;
  href: string;
}) {
  return (
    <section className="canvas-ink bg-bg text-fg">
      <div className="shell">
        <Link
          href={href}
          className="group block cursor-pointer border-t border-line py-[clamp(3rem,8vw,7rem)]"
        >
          <Reveal>
            <span className="label text-muted">{label}</span>
            <div className="mt-6 flex items-end justify-between gap-8">
              <span className="display text-h2 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[clamp(0.5rem,1.5vw,1.75rem)]">
                {title}
              </span>
              <span
                aria-hidden
                className="shrink-0 translate-y-2 text-h3 opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100"
              >
                ↗
              </span>
            </div>
          </Reveal>
        </Link>
      </div>
    </section>
  );
}
