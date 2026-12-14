import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "./chrome";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="lost wrap">
        <article className="lost-ticket">
          <div className="lost-main">
            <p className="lost-kind">Lost and found</p>
            <h1 className="lost-code">404</h1>
            <p className="lost-text">
              This ticket doesn&apos;t open anything. The page may have moved, or the link has a
              typo.
            </p>
            <div className="lost-actions">
              <Link href="/" className="btn btn-ink">
                Back to the home page
              </Link>
              <Link href="/#work" className="btn btn-line">
                See my work
              </Link>
            </div>
          </div>
          <div className="lost-stub">
            <span className="stamp lost-stamp">Void</span>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
