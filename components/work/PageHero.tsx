import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/ui/TextReveal";

interface PageHeroProps {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  meta?: { label: string; value: string }[];
  back?: { href: string; label: string };
}

/**
 * The masthead every interior page opens with. Keeps sub-pages inside the
 * same editorial frame as the homepage instead of starting a new language.
 */
export default function PageHero({
  index,
  eyebrow,
  title,
  intro,
  meta,
  back,
}: PageHeroProps) {
  return (
    <header className="canvas-ink grain relative bg-bg pb-[clamp(3rem,7vw,6rem)] pt-[clamp(9rem,20vh,15rem)] text-fg">
      <div className="shell">
        <Reveal>
          <div className="flex items-baseline justify-between gap-6">
            <span className="label text-muted">
              <span className="tabular-nums">{index}</span>
              <span className="mx-2 opacity-40">/</span>
              {eyebrow}
            </span>
            {back && (
              <Link href={back.href} className="label link-underline text-muted">
                ← {back.label}
              </Link>
            )}
          </div>
          <div className="hairline mt-5" />
        </Reveal>

        <TextReveal
          as="h1"
          text={title}
          className="display text-h1 mt-[clamp(2.5rem,7vw,6rem)] max-w-[16ch]"
          stagger={0.04}
        />

        {intro && (
          <Reveal delay={0.12}>
            <p className="text-body-lg mt-[clamp(1.75rem,4vw,3rem)] max-w-[52ch] text-muted">
              {intro}
            </p>
          </Reveal>
        )}

        {meta && meta.length > 0 && (
          <Reveal delay={0.16}>
            <dl className="mt-[clamp(2.5rem,6vw,4.5rem)] grid grid-cols-2 gap-8 border-t border-line pt-8 sm:grid-cols-4">
              {meta.map((m) => (
                <div key={m.label}>
                  <dt className="label text-muted">{m.label}</dt>
                  <dd className="text-micro mt-3">{m.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </header>
  );
}
