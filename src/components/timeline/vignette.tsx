import type { ReactNode } from "react";

import type { VignetteKind } from "@/content/timeline";

import styles from "./timeline.module.css";

const bars = (count: number) =>
  Array.from({ length: count }, (_, index) => <i key={index} />);

const drawings: Record<VignetteKind, ReactNode> = {
  website: bars(4),
  support: (
    <>
      <i className={styles.monitor}>
        <b />
      </i>
      <i className={styles.powerButton} />
    </>
  ),
  clients: bars(2),
  board: (
    <>
      {bars(3)}
      <b />
    </>
  ),
  loader: bars(3),
  mortgage: (
    <svg viewBox="0 0 160 110">
      <path pathLength="1" d="M20 98V54L80 14l60 40v44H20z" />
      <path pathLength="1" d="M66 98V66h28v32" />
    </svg>
  ),
  growth: bars(6),
  barcode: bars(1),
};

interface VignetteProps {
  kind: VignetteKind;
}

/** A small moving drawing for one stop on the timeline. */
export function Vignette({ kind }: Readonly<VignetteProps>) {
  return (
    <div
      className={`${styles.vignette} ${styles[kind]}`}
      data-vignette
      aria-hidden="true"
    >
      {drawings[kind]}
    </div>
  );
}
