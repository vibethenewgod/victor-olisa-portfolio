import { Section, SectionHead } from "@/components/ui/Section";
import { sectionIndex } from "@/data/sections";
import Reveal from "@/components/ui/Reveal";
import { capabilities } from "@/data/capabilities";

/**
 * Four disciplines, set purely in type. No bars, no percentages — the
 * hierarchy does the work.
 */
export default function Capabilities() {
  return (
    <Section id="capabilities" canvas="paper">
      <SectionHead
        index={sectionIndex("capabilities")}
        eyebrow="Capabilities"
        title="What I bring to a project."
        note="Four disciplines that keep overlapping"
      />

      <div className="shell mt-[clamp(3.5rem,8vw,7rem)]">
        {capabilities.map((cap) => (
          <Reveal key={cap.title}>
            <div className="grid gap-6 border-t border-line py-[clamp(2rem,4vw,3.5rem)] last:border-b md:grid-cols-12 md:gap-8">
              <div className="flex items-baseline gap-5 md:col-span-5">
                <span className="label text-muted tabular-nums">{cap.index}</span>
                <h3 className="display text-h3">{cap.title}</h3>
              </div>

              <ul className="flex flex-col gap-3 md:col-span-6 md:col-start-7">
                {cap.items.map((item) => (
                  <li
                    key={item}
                    className="text-body-lg text-muted transition-colors duration-300 hover:text-fg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
