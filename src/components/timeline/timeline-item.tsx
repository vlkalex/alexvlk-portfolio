"use client";

import Link from "next/link";
import { useRef } from "react";

import type { TimelineStop } from "@/content/timeline";
import { useOnScreen } from "@/hooks/use-on-screen";

import styles from "./timeline.module.css";
import { Vignette } from "./vignette";

/** Everything above the reading line, however far up. */
const REACHED = "1000000px 0px -38% 0px";

interface TimelineItemProps {
  stop: TimelineStop;
}

export function TimelineItem({ stop }: Readonly<TimelineItemProps>) {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useOnScreen(ref, { rootMargin: REACHED });
  const awake = useOnScreen(ref);

  return (
    <li ref={ref} data-reached={reached} data-awake={awake}>
      <Vignette kind={stop.vignette} />
      <div>
        <p className={styles.time}>{stop.time}</p>
        <h3>{stop.title}</h3>
        <p>
          {stop.description}{" "}
          {stop.project && (
            <Link href={stop.project} scroll={false}>
              Open the project
            </Link>
          )}
        </p>
      </div>
    </li>
  );
}
