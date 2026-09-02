import { Section, SectionHead } from "@/components/ui/Section";
import { sectionIndex } from "@/data/sections";
import Reveal from "@/components/ui/Reveal";
import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";

export default function Experience() {
  return (
    <Section id="experience" canvas="paper" size="sm">
      <SectionHead index={sectionIndex("experience")} eyebrow="Experience" note="Kept short on purpose" />

      <div className="shell mt-[clamp(3rem,6vw,5rem)]">
        <ol>
          {experience.map((item, i) => {
            const body = (
              <div
                className={cn(
                  "grid gap-4 py-[clamp(1.75rem,3.5vw,3rem)] md:grid-cols-12 md:gap-8",
                  item.placeholder && "opacity-55"
                )}
              >
                <div className="md:col-span-1">
                  <span className="label text-muted tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="md:col-span-5">
                  <h3 className="display text-h3">{item.role}</h3>
                  <p className="text-body mt-2 text-muted">{item.company}</p>
                </div>

                <div className="md:col-span-4">
                  {item.description && (
                    <p className="text-micro max-w-[42ch] text-muted">
                      {item.description}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2 md:text-right">
                  <span className="label text-muted tabular-nums">{item.date}</span>
                </div>
              </div>
            );

            return (
              <li
                key={`${item.role}-${item.company}-${i}`}
                className="border-t border-line last:border-b"
              >
                <Reveal>
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="block cursor-pointer transition-opacity duration-300 hover:opacity-70"
                    >
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
