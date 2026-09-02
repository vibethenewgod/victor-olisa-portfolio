import Link from "next/link";
import { nav, site, socials } from "@/data/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="canvas-ink bg-bg text-fg">
      <div className="shell">
        <div className="hairline" />

        <div className="grid gap-14 py-[clamp(3.5rem,7vw,6rem)] md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="display text-h3">{site.name}</p>
            <p className="label mt-4 text-muted">{site.role}</p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="label text-muted">Navigate</p>
            <ul className="mt-6 flex flex-col gap-3">
              {nav
                .filter((item) => !("external" in item && item.external))
                .map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="link-underline text-micro">
                      {item.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="label text-muted">Elsewhere</p>
            <ul className="mt-6 flex flex-col gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer noopener"
                    className="link-underline text-micro"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hairline" />

        <div className="flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-muted">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="label text-muted">Designed &amp; built by {site.name}</p>
          <a href="#top" className="label link-underline">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
