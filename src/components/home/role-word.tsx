import { useEffect, useRef } from "react";
import type { CSSProperties, ReactNode } from "react";

import { NameCursor } from "@/components/ui/name-cursor";
import type { Lettering, Role } from "@/content/roles";

import styles from "./hero.module.css";

const decorations: Partial<Record<Lettering, ReactNode>> = {
  designer: (
    <>
      <i className={styles.selection}>
        <b />
        <b />
        <b />
        <b />
      </i>
      <NameCursor className={styles.cursor} color="#15131f" textColor="#fff" />
    </>
  ),
  developer: <i className={styles.caret} />,
  gamer: <i className={styles.score}>+100</i>,
  carLover: <i className={styles.speed} />,
};

/** Makes the word as big as the screen allows. */
function fitToScreen(element: HTMLElement) {
  const wide = innerWidth > 820;
  const largest = wide
    ? Math.min(innerWidth * 0.155, innerHeight * 0.27)
    : Math.min(innerWidth * 0.3, innerHeight * 0.17);
  element.style.fontSize = "100px";
  const available = element.parentElement?.clientWidth ?? innerWidth;
  const word = element.firstElementChild;
  const width = word instanceof HTMLElement ? word.offsetWidth : available;
  element.style.fontSize = `${Math.min(largest, (97 * available) / width)}px`;
}

interface RoleWordProps {
  role: Role;
}

export function RoleWord({ role }: Readonly<RoleWordProps>) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let mounted = true;
    const fit = () => {
      if (mounted && ref.current) fitToScreen(ref.current);
    };
    fit();
    void document.fonts.ready.then(fit);
    addEventListener("resize", fit);
    return () => {
      mounted = false;
      removeEventListener("resize", fit);
    };
  }, [role]);

  return (
    <span
      ref={ref}
      className={`${styles.role} ${styles[role.lettering]}`}
      data-stage="role"
      aria-hidden="true"
    >
      {/* The key restarts the entrance animation for every word */}
      <span key={role.word} className={styles.word}>
        {[...role.word].map((letter, index) => (
          <span key={index} style={{ "--k": index } as CSSProperties}>
            {letter === " " ? "\u00a0" : letter}
          </span>
        ))}
        {decorations[role.lettering]}
      </span>
    </span>
  );
}
