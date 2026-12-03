import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Legal",
  description: "Company details for Agent1000, a product of PixelPulse (Pty) Ltd, registered in South Africa.",
  alternates: { canonical: "/legal" },
};

/**
 * The only page added for legal reasons, and it stays a stub until the
 * registration details and the operator's actual terms are settled. Do not grow
 * this into an About page.
 */
export default function LegalPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-[640px] px-6 py-12">
          <h1 className="font-display text-head font-semibold tracking-tight text-ink">Legal</h1>
          <p className="mt-4 text-lede text-muted">
            Agent1000 is a product of PixelPulse (Pty) Ltd, a private company
            registered in South Africa.
          </p>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-body">
            <dt className="text-muted">Company</dt>
            <dd className="text-ink">PixelPulse (Pty) Ltd</dd>
            <dt className="text-muted">Registration number</dt>
            <dd className="tabular text-ink">2024/259562/07</dd>
            <dt className="text-muted">Registered office</dt>
            <dd className="text-ink">
              Stand No 533 Bopape
              <br />
              Makotopong
              <br />
              Polokwane
              <br />
              <span className="tabular">0723</span>
            </dd>
          </dl>
          <p className="mt-6 text-body text-muted">
            Terms of use to be added before this site goes public.
          </p>
          <p className="mt-3 text-body text-muted">
            How Agent1000 handles personal information is set out in the{" "}
            <Link href="/privacy" className="text-signal underline">
              privacy notice
            </Link>
            .
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
