import Link from "next/link";
import ArrowLink from "@/components/ui/ArrowLink";

export default function NotFound() {
  return (
    <section className="canvas-ink grain flex min-h-svh flex-col justify-between bg-bg pb-16 pt-[clamp(9rem,20vh,15rem)] text-fg">
      <div className="shell">
        <p className="label text-muted">Error / 404</p>
        <div className="hairline mt-5" />
        <h1 className="display text-h1 mt-[clamp(2.5rem,7vw,6rem)] max-w-[14ch]">
          This page doesn&rsquo;t exist.
        </h1>
        <p className="text-body-lg mt-8 max-w-[42ch] text-muted">
          The link may be old, or the work may have moved. Everything else is
          still where you left it.
        </p>
      </div>

      <div className="shell flex flex-wrap gap-x-10 gap-y-4">
        <ArrowLink href="/" size="lg">
          Back home
        </ArrowLink>
        <Link href="/#work" className="label link-underline self-center text-muted">
          Selected work
        </Link>
        <Link href="/#contact" className="label link-underline self-center text-muted">
          Contact
        </Link>
      </div>
    </section>
  );
}
