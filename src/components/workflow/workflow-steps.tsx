import { useEffect, useRef } from "react";
import type { RefObject } from "react";

import { steps } from "@/content/workflow";
import { scrollBehavior } from "@/lib/motion";

import styles from "./workflow.module.css";

interface WorkflowStepsProps {
  ref: RefObject<HTMLDivElement | null>;
  beat: number;
  onPick: (beat: number) => void;
}

export function WorkflowSteps({
  ref: row,
  beat,
  onPick,
}: Readonly<WorkflowStepsProps>) {
  const currentButton = useRef<HTMLButtonElement>(null);
  const current = steps.findLastIndex((step) => step.beat <= beat);

  useEffect(() => {
    if (!row.current || !currentButton.current) return;
    const { offsetLeft, offsetWidth } = currentButton.current;
    row.current.scrollTo({
      left: offsetLeft - (row.current.clientWidth - offsetWidth) / 2,
      behavior: scrollBehavior(),
    });
  }, [row, current]);

  return (
    <div ref={row} className={styles.steps} role="group" aria-label="Steps">
      {steps.map((step, index) => (
        <button
          key={step.name}
          ref={index === current ? currentButton : undefined}
          type="button"
          aria-current={index === current ? "step" : undefined}
          data-past={index <= current}
          onClick={() => onPick(step.beat)}
        >
          {step.name}
        </button>
      ))}
    </div>
  );
}
