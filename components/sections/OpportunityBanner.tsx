import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/ui/TextReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import Marquee from "@/components/ui/Marquee";

const disciplines = [
  "Creative Direction",
  "Marketing",
  "Content",
  "Videography",
  "Web Design",
  "Web Development",
  "Digital Experiences",
  "Visual Communication",
  "Technology",
];

export default function OpportunityBanner() {
  return (
    <Section
      id="opportunities"
      canvas="ink"
      size="flush"
      className="overflow-hidden pt-section-sm"
    >
      <div className="shell">
        <TextReveal
          as="h2"
          text="I’m open for new opportunities."
          className="display text-h1 max-w-[15ch]"
        />

        <div className="mt-[clamp(2.5rem,6vw,5rem)] grid items-end gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-6" delay={0.1}>
            <MagneticButton href="/#contact">Let&rsquo;s talk</MagneticButton>
          </Reveal>

          <Reveal className="md:col-span-5 md:col-start-8" delay={0.18}>
            <p className="text-micro text-muted max-w-[44ch] leading-relaxed">
              Available for creative direction, digital projects, collaborations,
              freelance work and interesting ideas.
            </p>
          </Reveal>
        </div>
      </div>

      <Marquee items={disciplines} className="mt-[clamp(4rem,9vw,8rem)] border-b-0" speed={52} />
    </Section>
  );
}
