"use client";

import Image from "next/image";
import { useRef } from "react";

import { scrollBehavior } from "@/lib/motion";

import styles from "./project-detail.module.css";

interface ScreenCarouselProps {
  label: string;
  screens: { src: string; alt: string; caption: string }[];
}

export function ScreenCarousel({
  label,
  screens,
}: Readonly<ScreenCarouselProps>) {
  const row = useRef<HTMLDivElement>(null);

  function move(steps: number) {
    const screen = row.current?.firstElementChild;
    if (!(screen instanceof HTMLElement)) return;
    row.current?.scrollBy({
      left: steps * screen.offsetWidth,
      behavior: scrollBehavior(),
    });
  }

  return (
    <>
      <div
        ref={row}
        className={styles.screens}
        tabIndex={0}
        role="group"
        aria-label={label}
      >
        {screens.map(({ src, alt, caption }) => (
          <figure key={src}>
            <Image
              src={src}
              alt={alt}
              width={786}
              height={1704}
              sizes="316px"
            />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className={styles.arrows}>
        <button
          type="button"
          aria-label="Previous screen"
          onClick={() => move(-1)}
        >
          ←
        </button>
        <button type="button" aria-label="Next screen" onClick={() => move(1)}>
          →
        </button>
      </div>
    </>
  );
}
