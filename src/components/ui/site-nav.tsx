import Link from "next/link";

import styles from "./site-nav.module.css";

export function SiteNav() {
  return (
    <nav className={styles.top} aria-label="Main">
      <Link href="/" className={styles.me}>
        Alex
      </Link>
      <span>
        <Link href="/#work">Projects</Link>
        <Link href="/#road">Timeline</Link>
        <Link href="/#hello">Contact</Link>
      </span>
    </nav>
  );
}
