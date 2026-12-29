"use client";

import Link from "next/link";
import { useRef } from "react";
import type { ReactNode } from "react";

import { useOnScreen } from "@/hooks/use-on-screen";

import styles from "./project-tiles.module.css";

interface ProjectTileProps {
  href: string;
  className: string;
  children: ReactNode;
}

/** Fans out on hover, or in the middle of the screen where there is no hover. */
export function ProjectTile({
  href,
  className,
  children,
}: Readonly<ProjectTileProps>) {
  const ref = useRef<HTMLAnchorElement>(null);
  const fansOut = useOnScreen(ref, {
    rootMargin: "-35% 0px -35% 0px",
    media: "(hover: none)",
  });

  return (
    <Link
      ref={ref}
      href={href}
      scroll={false}
      className={`${styles.tile} ${className}`}
      data-tile={href}
      data-fan
      data-in={fansOut}
    >
      {children}
    </Link>
  );
}
