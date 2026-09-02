import { Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/ui/TextReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { contact, socials } from "@/data/site";
import { sectionIndex } from "@/data/sections";

/**
 * The closing statement. Two lines, one action, four ways to reach me.
 * Nothing else.
 */
export default function Contact() {
  return (
    <Section id="contact" canvas="ink" className="grain">
      <div className="shell">
        <Reveal>
          <div className="hairline" />
          <p className="label pt-5 text-muted">
            <span className="tabular-nums">{sectionIndex("contact")}</span>
            <span className="mx-2 opacity-40">/</span>
            Contact
          </p>
        </Reveal>

        <div className="mt-[clamp(4rem,11vw,10rem)]">
          <TextReveal
            as="h2"
            text="Have an idea?"
            className="display text-h1"
            stagger={0.05}
          />
          <TextReveal
            as="p"
            text="Let’s make it happen."
            className="display text-h1 text-muted"
            stagger={0.05}
            delay={0.12}
          />
        </div>

        <Reveal className="mt-[clamp(3rem,7vw,6rem)]" delay={0.1}>
          <MagneticButton href={`mailto:${contact.email}`}>
            Let&rsquo;s talk
          </MagneticButton>
        </Reveal>

        <div className="mt-[clamp(4rem,10vw,9rem)] grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {socials.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <a
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer noopener"
                className="group flex h-full cursor-pointer flex-col gap-4 bg-bg py-6 transition-colors duration-500 sm:justify-between sm:gap-10 sm:px-6 sm:py-8 sm:first:pl-0"
              >
                <span className="label text-muted">{s.label}</span>
                <span className="flex items-end justify-between gap-4">
                  <span className="text-body-lg transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1">
                    {s.value}
                  </span>
                  <span
                    aria-hidden
                    className="translate-y-1 text-body opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    ↗
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
