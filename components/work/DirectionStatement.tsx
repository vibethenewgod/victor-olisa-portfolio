import Reveal from "@/components/ui/Reveal";
import TextReveal from "@/components/ui/TextReveal";
import ArrowLink from "@/components/ui/ArrowLink";
import DirectionPlate from "@/components/ui/DirectionPlate";

/* How the work actually runs, in the order it runs. */
const method = [
  {
    index: "01",
    title: "Interrogate the brief",
    body: "What is this actually for, who has to believe it, and what would make them believe it. Most work fails here, long before anyone makes anything.",
  },
  {
    index: "02",
    title: "Find the idea",
    body: "Not the cleverest idea — the one that still works after it meets a budget, a timeline and a platform. A concept that only holds up in the deck isn't a concept.",
  },
  {
    index: "03",
    title: "Set the direction",
    body: "Written down and shown, so everyone building is building the same thing. Tone, look, language, pace. The point is that nobody has to guess.",
  },
  {
    index: "04",
    title: "Hold the line",
    body: "Through the shoot, the edit, the build, the launch. A hundred small decisions either protect the idea or quietly erode it. Someone has to be accountable for that.",
  },
];

/**
 * Shown while there are no published case studies. It is not a placeholder:
 * the discipline is argued rather than listed, which is the more useful thing
 * to read anyway.
 */
export default function DirectionStatement() {
  return (
    <section className="canvas-ink bg-bg pb-section pt-[clamp(2rem,5vw,4rem)] text-fg">
      <div className="shell">
        <Reveal>
          <div className="hairline" />
        </Reveal>

        <TextReveal
          as="h2"
          text="Direction is deciding what the work is about, then protecting that decision all the way to the last frame."
          className="display text-h2 mt-[clamp(2.5rem,6vw,5rem)] max-w-[20ch]"
          stagger={0.03}
        />

        <div className="mt-[clamp(3.5rem,8vw,7rem)] grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="flex flex-col gap-[clamp(1.75rem,3vw,2.75rem)] md:col-span-7">
            <Reveal>
              <p className="text-body-lg text-muted">
                Most work fails in the brief, before anyone has made anything —
                because nobody agreed what the thing was for. I start there. Once
                that is settled, every decision after it gets easier and cheaper.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="text-body-lg text-muted">
                I direct with the constraints in the room rather than around
                them. The budget, the timeline, the platform it will live on and
                the people who have to build it are part of the idea, not
                obstacles to it. An idea is only worth having if it survives
                contact with production.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="text-body-lg text-muted">
                I work across the whole line — strategy, brand, campaign, content
                and the digital experience it lands in. That range isn&rsquo;t a
                list of services. It means the thinking and the making aren&rsquo;t
                handed between people who never speak, so the idea keeps its shape
                from the first conversation to the final delivery.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="text-body-lg">
                And I stay in it. Direction isn&rsquo;t a document you hand over
                and leave.
              </p>
            </Reveal>
          </div>

          <Reveal className="md:col-span-4 md:col-start-9" y={34}>
            <DirectionPlate aspect="1 / 1" label="Concept · Strategy · Direction" />
          </Reveal>
        </div>

        {/* Method */}
        <div className="mt-[clamp(4rem,10vw,9rem)]">
          <Reveal>
            <p className="label text-muted">How the work runs</p>
          </Reveal>

          <div className="mt-8">
            {method.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.04}>
                <div className="grid gap-4 border-t border-line py-[clamp(1.75rem,3.5vw,3rem)] last:border-b md:grid-cols-12 md:gap-8">
                  <span className="label text-muted tabular-nums md:col-span-1">
                    {step.index}
                  </span>
                  <h3 className="display text-h3 md:col-span-4">{step.title}</h3>
                  <p className="text-body max-w-[52ch] text-muted md:col-span-6 md:col-start-7">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="mt-[clamp(3rem,7vw,6rem)] flex flex-wrap items-baseline justify-between gap-6">
            <p className="display text-h3 max-w-[24ch]">
              Campaigns, identities and content direction — happy to walk you
              through the work.
            </p>
            <ArrowLink href="/#contact" size="lg">
              Start a conversation
            </ArrowLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
