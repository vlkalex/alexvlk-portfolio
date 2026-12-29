"use client";

import { useEffect, useRef } from "react";

import styles from "./timeline.module.css";

/** Where on the screen the line ends, from the top. */
const READING_LINE = 0.62;

/** Follows the reader down the timeline. */
export function ProgressLine() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const draw = () => {
      const line = ref.current;
      const track = line?.parentElement?.getBoundingClientRect();
      if (!line || !track) return;
      const progress = (innerHeight * READING_LINE - track.top) / track.height;
      line.style.transform = `scaleY(${Math.min(1, Math.max(0, progress))})`;
    };
    draw();
    addEventListener("scroll", draw, { passive: true });
    return () => removeEventListener("scroll", draw);
  }, []);

  return <div ref={ref} className={styles.line} aria-hidden="true" />;
}
