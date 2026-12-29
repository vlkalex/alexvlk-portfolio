"use client";

import Link from "next/link";
import { useRef } from "react";

import { useOnScreen } from "@/hooks/use-on-screen";
import { scrollBehavior } from "@/lib/motion";

import { useWorkflow } from "./use-workflow";
import { WorkflowChat } from "./workflow-chat";
import { WorkflowScene } from "./workflow-scene";
import { WorkflowSteps } from "./workflow-steps";
import styles from "./workflow.module.css";

export function WorkflowSection() {
  const workflow = useWorkflow();
  const steps = useRef<HTMLDivElement>(null);
  const flow = useRef<HTMLDivElement>(null);
  const awake = useOnScreen(flow);

  /** On a phone the steps, picture and chat fill one screen, so bring them into place. */
  function settle() {
    if (!steps.current || innerWidth > 820) return;
    const { top } = steps.current.getBoundingClientRect();
    if (Math.abs(top - 10) <= 24) return;
    steps.current.scrollIntoView({ behavior: scrollBehavior() });
  }

  return (
    <section className={styles.workflow} data-solid>
      <div className="wide">
        <div className={styles.intro}>
          <h2>From “just add an email” to a real feature</h2>
          <p>
            This is how I work, in one short chat. Press send to move it along.
            It’s a shortened retelling, but the feedback form in Sealed Market
            did start with a friend saying that.
          </p>
        </div>
        <WorkflowSteps
          ref={steps}
          beat={workflow.beat}
          onPick={(beat) => {
            settle();
            workflow.jump(beat);
          }}
        />
        <div
          ref={flow}
          className={styles.flow}
          data-v={workflow.view}
          data-n={workflow.beat}
          data-t={workflow.turn}
          data-awake={awake}
        >
          <WorkflowScene turn={workflow.turn} onReport={workflow.tryForm} />
          <WorkflowChat
            workflow={workflow}
            onSend={() => {
              settle();
              workflow.send();
            }}
          />
        </div>
        <p className={styles.tools}>
          Mostly React, React Native, TypeScript and Next.js.
          <br />
          <Link href="/how-i-work">More about how I work with agents</Link>
        </p>
      </div>
    </section>
  );
}
