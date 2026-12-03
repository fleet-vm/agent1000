import Link from "next/link";
import { Logo } from "@/components/Logo";

/**
 * Three short columns and a hairline row. The entity name must match the CIPC
 * registration exactly before this goes public -- see the README.
 */
const COLUMNS = [
  {
    heading: "Product",
    links: [
      { href: "/agents", label: "Agents" },
      { href: "/use-cases", label: "Use cases" },
      { href: "/guide", label: "Guide" },
      { href: "/request", label: "Request a demo" },
    ],
  },
  {
    heading: "Partners",
    links: [
      { href: "/partners", label: "Certified partners" },
      { href: "/resellers", label: "Become a reseller" },
    ],
  },
  {
    heading: "Company",
    links: [
      { href: "/blog", label: "Blog" },
      /* /legal carries the ECTA s43 details, which have to be findable from
         the site, not just present on it. Keep this link. */
      { href: "/legal", label: "Legal" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-surface">
      <div className="mx-auto w-full max-w-[1120px] px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Agent1000 home" className="inline-block">
              <Logo size={19} label={false} />
            </Link>
            <p className="mt-3 max-w-[30ch] text-meta text-muted">
              An AI workforce for South African small and medium businesses and public institutions.
            </p>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.heading}>
              <p className="text-micro font-medium tracking-[0.12em] text-muted uppercase">
                {column.heading}
              </p>
              <ul className="mt-3 flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-ui text-ink transition-colors duration-150 hover:text-signal"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-rule pt-5 text-meta text-muted">
          <span>
            Agent1000 is a product of PixelPulse (Pty) Ltd, reg.{" "}
            <span className="tabular">2024/259562/07</span>
          </span>
          <span className="tabular">2026</span>
          <span className="ml-auto">Built in South Africa</span>
        </div>
      </div>
    </footer>
  );
}
