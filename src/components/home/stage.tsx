import { useEffect, useRef } from "react";

import { whenIdle } from "@/lib/idle";
import type { Stage as StageController } from "@/lib/stage/create-stage";

import styles from "./stage.module.css";

interface StageProps {
  background: string;
  /** The word that is showing, whose object comes to the front. */
  focus: number;
  paused: boolean;
}

/** The 3D objects behind the page. three.js loads after the page itself, and the page works without it. */
export function Stage({ background, focus, paused }: Readonly<StageProps>) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<StageController | null>(null);
  const latest = useRef({ focus, paused });

  useEffect(() => {
    latest.current = { focus, paused };
    stage.current?.focus(focus);
    stage.current?.setRunning(!paused);
  }, [focus, paused]);

  useEffect(() => {
    let mounted = true;
    const cancel = whenIdle(() => {
      import("@/lib/stage/create-stage")
        .then(({ createStage }) => {
          if (!mounted || !canvas.current) return;
          stage.current = createStage(canvas.current);
          stage.current.focus(latest.current.focus);
          stage.current.setRunning(!latest.current.paused);
        })
        .catch((error: unknown) => {
          console.warn("The 3D objects can't be shown here.", error);
        });
    });
    return () => {
      mounted = false;
      cancel();
      stage.current?.destroy();
      stage.current = null;
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div className={styles.ground} style={{ background }} />
      <canvas ref={canvas} className={styles.stage} />
    </div>
  );
}
