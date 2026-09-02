import Image from "next/image";
import { Section, SectionHead } from "@/components/ui/Section";
import { sectionIndex } from "@/data/sections";
import Reveal from "@/components/ui/Reveal";
import { collaborations } from "@/data/collaborations";
import { cn } from "@/lib/utils";
import { pad } from "@/lib/utils";

/**
 * A credibility list, not a logo wall. Each row is a hairline-separated
 * line of type that inverts on hover; logos slot in later without changing
 * the composition.
 */
export default function Collaborations() {
  return (
    <Section id="collaborations" canvas="ink">
      <SectionHead
        index={sectionIndex("collaborations")}
        eyebrow="Selected Collaborations"
        title="Brands, companies & projects."
        note="Some of the people and projects I’ve helped bring to life"
      />

      <div className="shell mt-[clamp(3.5rem,8vw,7rem)]">
        <ul>
          {collaborations.map((c, i) => {
            const Row = (
              <div
                className={cn(
                  "group relative flex items-center gap-5 py-6 sm:gap-10 sm:py-8",
                  c.placeholder && "opacity-55"
                )}
              >
                {/* Hover inversion sweep */}
                <span
                  aria-hidden
                  className="absolute inset-x-[calc(var(--spacing-gutter)*-0.5)] inset-y-0 origin-bottom scale-y-0 bg-fg transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-y-100"
                />

                <span className="label relative z-10 shrink-0 text-muted tabular-nums transition-colors duration-300 group-hover:text-bg">
                  {pad(i)}
                </span>

                <span className="relative z-10 flex min-w-0 items-baseline gap-5 transition-colors duration-300 group-hover:text-bg">
                  {c.logo ? (
                    <Image
                      src={c.logo}
                      alt={c.name}
                      width={140}
                      height={36}
                      className="h-7 w-auto object-contain sm:h-9"
                    />
                  ) : (
                    <span className="display text-h3">{c.name}</span>
                  )}
                </span>

                {c.industry && (
                  <span className="label relative z-10 hidden shrink-0 text-muted transition-colors duration-300 group-hover:text-bg lg:block lg:w-44">
                    {c.industry}
                  </span>
                )}
                {c.role && (
                  <span className="label relative z-10 hidden shrink-0 text-muted transition-colors duration-300 group-hover:text-bg lg:block lg:w-40">
                    {c.role}
                  </span>
                )}
                <span className="label relative z-10 ml-auto shrink-0 self-center pl-4 text-right text-muted transition-colors duration-300 group-hover:text-bg">
                  {c.location}
                </span>
                {c.year && (
                  <span className="label relative z-10 shrink-0 text-muted tabular-nums transition-colors duration-300 group-hover:text-bg">
                    {c.year}
                  </span>
                )}
              </div>
            );

            return (
              <li key={`${c.name}-${i}`} className="border-t border-line last:border-b">
                <Reveal>
                  {c.href ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="block cursor-pointer"
                    >
                      {Row}
                    </a>
                  ) : (
                    Row
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>

        {/* Self-removing hint: disappears as soon as real entries replace the shells. */}
        {collaborations.some((c) => c.placeholder) && (
          <Reveal>
            <p className="label mt-8 text-muted">
              Add real organisations in{" "}
              <span className="text-fg">data/collaborations.ts</span>
            </p>
          </Reveal>
        )}
      </div>
    </Section>
  );
}
