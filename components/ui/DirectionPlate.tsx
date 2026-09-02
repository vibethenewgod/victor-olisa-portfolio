import { cn } from "@/lib/utils";

/**
 * An original graphic panel for the Creative Direction work — not a photograph.
 *
 * The word overprints itself, solid against outline, the way a poster proof
 * does before the ink settles. It is drawn in the site's own type at container
 * scale (`cqw`), so it stays sharp at any size and there is no asset to manage.
 */

const INK = "#f2f1ef";

const lines = [
  { fill: true, x: "-2%", opacity: 1 },
  { fill: false, x: "4%", opacity: 0.9 },
  { fill: true, x: "0%", opacity: 0.26 },
];

export default function DirectionPlate({
  className,
  aspect = "16 / 10",
  label = "Concept · Strategy · Direction · Execution",
}: {
  className?: string;
  aspect?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "grain @container relative flex flex-col justify-between overflow-hidden",
        "border border-white/10 bg-[#111111] p-[5cqw] text-[#f2f1ef]",
        className
      )}
      style={{ aspectRatio: aspect }}
    >
      <span className="label text-[2.4cqw] leading-none opacity-45" aria-hidden>
        Discipline
      </span>

      <div className="flex flex-1 flex-col justify-center py-[3cqw]" aria-hidden>
        {lines.map((line, i) => (
          <span
            key={i}
            className="display block whitespace-nowrap text-[20cqw] leading-[0.8] tracking-[-0.055em]"
            style={{
              transform: `translateX(${line.x})`,
              opacity: line.opacity,
              // Knock out the fill, not the colour: setting `color` to
              // transparent would take the stroke with it.
              WebkitTextFillColor: line.fill ? INK : "transparent",
              WebkitTextStroke: line.fill ? undefined : `1px ${INK}`,
            }}
          >
            Direction
          </span>
        ))}
      </div>

      <span className="label text-[2.4cqw] leading-none opacity-60">{label}</span>
    </div>
  );
}
