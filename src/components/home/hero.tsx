"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";

import actionStyles from "@/components/ui/action-links.module.css";
import { ExternalLink } from "@/components/ui/external-link";
import { GITHUB_URL, LINKEDIN_URL } from "@/content/links";
import { roles } from "@/content/roles";
import { whenIdle } from "@/lib/idle";
import { prefersReducedMotion } from "@/lib/motion";

import styles from "./hero.module.css";
import { RoleWord } from "./role-word";
import { Stage } from "./stage";

const ROLE_TIME = 3600;
const SWIPE_DISTANCE = 50;

export function Hero() {
  const [active, setActive] = useState(0);
  const [automatic, setAutomatic] = useState(true);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const projectIsOpen = usePathname() !== "/";

  useEffect(() => {
    if (!automatic || projectIsOpen || prefersReducedMotion()) return;
    const timer = setInterval(() => {
      if (document.hidden || scrollY >= innerHeight) return;
      setActive((index) => (index + 1) % roles.length);
    }, ROLE_TIME);
    return () => clearInterval(timer);
  }, [automatic, projectIsOpen]);

  // The other letterings load quietly, before their words turn up.
  useEffect(
    () =>
      whenIdle(() => {
        const page = getComputedStyle(document.documentElement);
        for (const { word, font } of roles) {
          // The variable also lists a fallback, which not every device has.
          const [family] = page.getPropertyValue(font).split(",");
          document.fonts.load(`20px ${family}`, word).catch(() => {});
        }
      }),
    [],
  );

  function show(index: number) {
    setAutomatic(false);
    setActive((index + roles.length) % roles.length);
  }

  function startSwipe({ touches }: TouchEvent) {
    const touch = touches[0];
    swipeStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function endSwipe({ changedTouches }: TouchEvent) {
    const touch = changedTouches[0];
    if (!swipeStart.current) return;
    const x = touch.clientX - swipeStart.current.x;
    const y = touch.clientY - swipeStart.current.y;
    swipeStart.current = null;
    const isSideways = Math.abs(x) > Math.abs(y) * 1.5;
    if (isSideways && Math.abs(x) >= SWIPE_DISTANCE) {
      show(active + (x < 0 ? 1 : -1));
    }
  }

  return (
    <>
      <Stage
        background={roles[active].background}
        focus={active}
        paused={projectIsOpen}
      />
      <section
        id="top"
        className={styles.hero}
        onTouchStart={startSwipe}
        onTouchEnd={endSwipe}
      >
        <h1>
          <span className="sr-only">
            Hi, I’m Alex, a designer, developer, gamer, car lover and
            binge-watcher.
          </span>
          <span className={styles.greeting} aria-hidden="true">
            Hi, I’m Alex, a
          </span>
          <RoleWord role={roles[active]} />
        </h1>
        <div className={styles.intro} data-stage="intro">
          <p>
            I’m a software developer in Prague. I build production-ready apps
            with the help of AI agents, and I design them too.
          </p>
          <p className={styles.free}>
            Available for contract work (B2B), in Prague or remote.
          </p>
          <div className={actionStyles.links}>
            <a className={actionStyles.pill} href="#work">
              See my projects
            </a>
            <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
            <ExternalLink href={LINKEDIN_URL}>LinkedIn</ExternalLink>
          </div>
          <div className={styles.dots} role="group" aria-label="What I am">
            {roles.map(({ word }, index) => (
              <button
                key={word}
                type="button"
                aria-label={`Show “${word}”`}
                aria-current={index === active || undefined}
                onClick={() => show(index)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
