import PageHero from "@/components/work/PageHero";
import NextUp from "@/components/work/NextUp";
import Reveal from "@/components/ui/Reveal";
import Plate from "@/components/ui/Plate";
import MagneticButton from "@/components/ui/MagneticButton";
import VideoFrame from "@/components/ui/VideoFrame";
import { categories, type Project } from "@/data/projects";

/**
 * One template for every case study: overview on paper, visuals full width,
 * a single live link, then the hand-off to the next project.
 */
export default function CaseStudy({
  project,
  next,
}: {
  project: Project;
  next: { title: string; href: string; label: string };
}) {
  const meta = categories[project.category];
  const visuals = project.images ?? [];

  return (
    <>
      <PageHero
        index={meta.index}
        eyebrow={meta.title}
        title={project.title}
        intro={project.description}
        /* Rows with nothing behind them are dropped rather than shown as a dash. */
        meta={[
          { label: "Year", value: project.year },
          { label: "Role", value: project.role ?? "" },
          { label: "Services", value: project.services?.join(", ") ?? "" },
          { label: "Client", value: project.client ?? "" },
        ].filter((m) => m.value && m.value !== "—")}
        back={{ href: meta.href, label: meta.title }}
      />

      {/* Overview */}
      <section className="canvas-paper bg-bg py-section text-fg">
        <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3">
            <Reveal>
              <div className="flex flex-col gap-8 md:sticky md:top-28">
                {project.role && (
                  <div>
                    <p className="label text-muted">My role</p>
                    <p className="text-micro mt-3">{project.role}</p>
                  </div>
                )}
                {project.tools && project.tools.length > 0 && (
                  <div>
                    <p className="label text-muted">Tools & technologies</p>
                    <ul className="mt-3 flex flex-col gap-1">
                      {project.tools.map((t, i) => (
                        <li key={`${t}-${i}`} className="text-micro">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {/* Services stand in for tools until the stack is confirmed. */}
                {!project.tools?.length && project.services?.length ? (
                  <div>
                    <p className="label text-muted">Services</p>
                    <ul className="mt-3 flex flex-col gap-1">
                      {project.services.map((t, i) => (
                        <li key={`${t}-${i}`} className="text-micro">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {project.year && project.year !== "—" && (
                  <div>
                    <p className="label text-muted">Year</p>
                    <p className="text-micro mt-3 tabular-nums">{project.year}</p>
                  </div>
                )}
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-8 md:col-start-5">
            <Reveal>
              <p className="label text-muted">Overview</p>
              <p className="text-body-lg mt-6 max-w-[58ch]">
                {project.overview ?? project.description}
              </p>
            </Reveal>

            {project.whatIDid && project.whatIDid.length > 0 && (
              <Reveal delay={0.08}>
                <div className="mt-[clamp(3rem,6vw,5rem)]">
                  <p className="label text-muted">What I did</p>
                  <ul className="mt-6">
                    {project.whatIDid.map((item, i) => (
                      <li
                        key={`${item}-${i}`}
                        className="flex items-baseline gap-5 border-t border-line py-5 last:border-b"
                      >
                        <span className="label shrink-0 text-muted tabular-nums">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-body-lg">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {project.liveUrl && (
              <Reveal delay={0.12}>
                <div className="mt-[clamp(3rem,6vw,5rem)]">
                  <MagneticButton href={project.liveUrl}>
                    Live website
                  </MagneticButton>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      {/* Visuals */}
      <section className="canvas-ink bg-bg pb-section text-fg">
        <div className="shell flex flex-col gap-[clamp(1.5rem,3vw,3rem)] pt-section">
          <Reveal>
            <div className="hairline" />
            <p className="label pt-5 text-muted">Project visuals</p>
          </Reveal>

          {project.video && (
            <Reveal y={40}>
              <VideoFrame video={project.video} title={project.title} />
            </Reveal>
          )}

          {visuals.length > 0 ? (
            visuals.map((src, i) => (
              <Reveal key={src} y={40} delay={i * 0.04}>
                <Plate
                  src={src}
                  alt={`${project.title} — visual ${i + 1}`}
                  aspect={i % 3 === 0 ? "16 / 9" : "4 / 3"}
                  sizes="100vw"
                />
              </Reveal>
            ))
          ) : (
            <>
              <Reveal y={40}>
                <Plate aspect="16 / 9" label="Visual" sizes="100vw" />
              </Reveal>
              <div className="grid gap-[clamp(1.5rem,3vw,3rem)] md:grid-cols-2">
                <Reveal y={40} delay={0.05}>
                  <Plate aspect="4 / 3" label="Visual" sizes="50vw" />
                </Reveal>
                <Reveal y={40} delay={0.1}>
                  <Plate aspect="4 / 3" label="Visual" sizes="50vw" />
                </Reveal>
              </div>
            </>
          )}
        </div>
      </section>

      <NextUp label={next.label} title={next.title} href={next.href} />
    </>
  );
}
