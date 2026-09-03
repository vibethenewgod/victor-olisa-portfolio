import { Section, SectionHead } from "@/components/ui/Section";
import { sectionIndex } from "@/data/sections";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/ui/TextReveal";
import Plate from "@/components/ui/Plate";
import { site } from "@/data/site";
import { publicAsset } from "@/lib/assets";

export default function About() {
  const portrait = publicAsset(site.portrait);

  return (
    <Section id="about" canvas="paper">
      <SectionHead index={sectionIndex("about")} eyebrow="About Me" note="The short version" />

      <div className="shell mt-[clamp(3rem,7vw,6rem)]">
        {/* The line the whole section hangs on. */}
        <TextReveal
          as="p"
          text="I don’t really like being limited to one medium."
          className="display text-h2 max-w-[16ch]"
          stagger={0.035}
        />

        <div className="mt-[clamp(3.5rem,8vw,7rem)] grid gap-12 md:grid-cols-12 md:gap-8">
          {/* Portrait — present, but never the loudest thing here. */}
          {portrait && (
            <Reveal className="md:col-span-4" y={34}>
              <div className="group">
                <Plate
                  src={portrait}
                  aspect="4 / 5"
                  label="Portrait"
                  sizes="(max-width: 768px) 100vw, 30vw"
                  alt={site.name}
                />
                <p className="label mt-4 text-muted">{site.name}</p>
              </div>
            </Reveal>
          )}

          <div
            className={
              portrait
                ? "flex flex-col gap-[clamp(1.75rem,3vw,2.75rem)] md:col-span-7 md:col-start-6"
                : "flex flex-col gap-[clamp(1.75rem,3vw,2.75rem)] md:col-span-8"
            }
          >
            <Reveal delay={0.06}>
              <p className="text-body-lg text-muted">
                I&rsquo;m naturally curious about how things work, how ideas are
                communicated and how technology can change the way we create.
                That curiosity has taken me from design and marketing into web
                development, digital experiences and emerging technologies.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-body-lg text-muted">
                I enjoy learning by doing, experimenting with new tools and
                taking ideas beyond what was originally imagined.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-4 grid grid-cols-2 gap-8 border-t border-line pt-8 sm:grid-cols-3">
                <div>
                  <p className="label text-muted">Availability</p>
                  <p className="text-micro mt-3">Available to travel anywhere</p>
                </div>
                <div>
                  <p className="label text-muted">Working across</p>
                  <p className="text-micro mt-3">Direction, digital, content</p>
                </div>
                <div>
                  <p className="label text-muted">Currently</p>
                  <p className="text-micro mt-3">Open for new work</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  );
}
