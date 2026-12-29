"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import type { ReactNode, SyntheticEvent } from "react";

import { prefersReducedMotion } from "@/lib/motion";

import styles from "./project-detail.module.css";

const EASING = "cubic-bezier(.7, 0, .15, 1)";
const FULL = "inset(0px 0px 0px 0px round 0px)";
const BELOW = "inset(100% 0px 0px 0px round 32px)";

/** The visible part of the project's tile, as a clip path. */
function tileClip(href: string) {
  const tile = document.querySelector(`[data-tile="${href}"]`);
  if (!tile) return BELOW;
  const { top, right, bottom, left } = tile.getBoundingClientRect();
  if (bottom <= 0 || top >= innerHeight) return BELOW;
  const sides = [top, innerWidth - right, innerHeight - bottom, left];
  return `inset(${sides.map((side) => `${Math.max(0, side)}px`).join(" ")} round 32px)`;
}

interface ProjectDialogProps {
  label: string;
  theme: "sealedMarket" | "bedna";
  children: ReactNode;
}

/** Shows a project over the home page, opening out of its own tile and closing back into it. */
export function ProjectDialog({
  label,
  theme,
  children,
}: Readonly<ProjectDialogProps>) {
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDialogElement>(null);
  const href = useRef(pathname);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    if (prefersReducedMotion()) return;
    dialog.animate([{ clipPath: tileClip(href.current) }, { clipPath: FULL }], {
      duration: 620,
      easing: EASING,
    });
  }, []);

  async function close() {
    const dialog = ref.current;
    if (!dialog) return;
    if (!prefersReducedMotion()) {
      const closing = dialog.animate(
        [{ clipPath: FULL }, { clipPath: tileClip(href.current) }],
        { duration: 420, easing: EASING, fill: "forwards" },
      );
      await closing.finished;
    }
    dialog.close();
  }

  function onCancel(event: SyntheticEvent) {
    event.preventDefault();
    void close();
  }

  return (
    <dialog
      ref={ref}
      className={`${styles.detail} ${styles[theme]}`}
      aria-label={label}
      onCancel={onCancel}
      onClose={() => router.back()}
    >
      <button type="button" className={styles.back} onClick={close}>
        Back to projects
      </button>
      {children}
    </dialog>
  );
}
