import { Section, SectionHead } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/ui/TextReveal";

/* The through-lines of the practice, pulled out as an index beside the copy. */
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
        index="03"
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
          {/* Left rail — the recurring themes. */}
          <div className="md:col-span-3">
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
                development, and visual communication, bringing different skills
                together to make ideas come to life.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="text-body-lg text-muted">
                I enjoy finding the best way to communicate an idea, whether that
                means building a website, developing a brand, creating content,
                directing a campaign, or shaping a digital{" "}
                <em className="accent not-italic">strategy</em>. To me,{" "}
                <em className="accent not-italic">creativity</em> is not just
                about making things look good. It&rsquo;s about solving problems
                and creating work that works.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="text-body-lg text-muted">
                I&rsquo;m particularly interested in the intersection of
                creativity, <em className="accent not-italic">technology</em>,
                and marketing. I&rsquo;m constantly exploring new tools,
                technologies, and ideas that can help me work smarter and push
                projects further.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="text-body-lg text-muted">
                I&rsquo;ve worked on projects across real estate, technology,
                events, and personal brands, giving me experience across
                everything from strategy and ideation to{" "}
                <em className="accent not-italic">execution</em> and project
                management.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="text-body-lg">
                I believe great work comes from staying curious, experimenting,
                and constantly evolving. I&rsquo;m{" "}
                <em className="accent not-italic">always learning</em>, always
                creating, and always working on something new.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
