import Link from "next/link";
import type { ReactNode } from "react";

import { SiteNav } from "./site-nav";

interface PageLayoutProps {
  children: ReactNode;
}

/** For pages that are mostly text. */
export function PageLayout({ children }: Readonly<PageLayoutProps>) {
  return (
    <>
      <SiteNav />
      <main className="mx-auto w-full max-w-4xl pt-32 sm:pt-40">
        {children}
      </main>
      <footer className="px-(--pad) py-16 text-center text-base text-muted">
        <Link href="/">Alex Vlk · 2026</Link>
      </footer>
    </>
  );
}
