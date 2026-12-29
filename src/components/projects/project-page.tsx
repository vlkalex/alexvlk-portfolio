import Link from "next/link";
import type { ReactNode } from "react";

import styles from "./project-detail.module.css";

interface ProjectPageProps {
  theme: "sealedMarket" | "bedna";
  children: ReactNode;
}

/** A project on its own page, for visitors who open its link directly. */
export function ProjectPage({ theme, children }: Readonly<ProjectPageProps>) {
  return (
    <main className={`${styles.detail} ${styles.page} ${styles[theme]}`}>
      <Link href="/#work" className={styles.back}>
        Back to projects
      </Link>
      {children}
    </main>
  );
}
