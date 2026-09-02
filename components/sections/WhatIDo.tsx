import { Section, SectionHead } from "@/components/ui/Section";
import { sectionIndex } from "@/data/sections";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/ui/TextReveal";

/* The through-lines of the practice, pulled out as an index beside the copy.
   Hidden on phones, where the essay should have the column to itself. */
const throughLines = [
  "Creativity",
  "Technology",
  "Marketing",
  "Strategy",
  "Execution",
  "Always learning",
];

export default function WhatIDo() {
  return (
    <Section id="what-i-do" canvas="paper">
      <SectionHead
        index={sectionIndex("what-i-do")}
        eyebrow="What I Do"
        note="Concept → strategy → direction → execution"
      />

      <div className="shell mt-[clamp(3rem,7vw,6rem)]">
        {/* Opening statement, set large. */}
        <TextReveal
          as="p"
          text="I’m Victor Olisa, a creative director and digital creative passionate about turning ideas into compelling experiences, brands, and digital products."
          className="display text-h3 max-w-[30ch] font-normal tracking-[-0.03em] md:max-w-[32ch]"
          stagger={0.02}
        />

        <div className="mt-[clamp(3.5rem,8vw,7rem)] grid gap-12 md:grid-cols-12 md:gap-8">
          {/* Left rail — tablet and desktop only. */}
          <div className="hidden md:col-span-3 md:block">
            <Reveal>
              <p className="label text-muted">Through-lines</p>
              <ul className="mt-6 flex flex-col gap-2 md:sticky md:top-28">
                {throughLines.map((item, i) => (
                  <li key={item} className="flex items-baseline gap-4">
                    <span className="label text-muted tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-micro">{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right column — the essay. */}
          <div className="flex flex-col gap-[clamp(1.75rem,3vw,2.75rem)] md:col-span-8 md:col-start-5">
            <Reveal>
              <p className="text-body-lg text-muted">
                I work across{" "}
                <em className="accent not-italic">creative direction</em>,{" "}
                <em className="accent not-italic">marketing</em>, content, web
                development, and visual communication, bringing strategy and
                creativity together to build things that work.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="text-body-lg text-muted">
                I&rsquo;m interested in where creativity,{" "}
                <em className="accent not-italic">technology</em>, and marketing
                meet, and I enjoy turning ideas into brands, digital
                experiences, campaigns, and content.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="text-body-lg text-muted">
                From real estate and technology to events and personal brands,
                I&rsquo;ve worked across different industries, taking projects
                from idea to <em className="accent not-italic">execution</em>.
              </p>
            </Reveal>

            {/* The closing beat, set as a statement rather than a paragraph. */}
            <Reveal delay={0.08}>
              <p className="display mt-2 text-h3 max-w-[16ch] leading-[1.1]">
                Always learning. Always creating. Always building. Always
                levelling up.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
