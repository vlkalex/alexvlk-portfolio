import { useEffect, useState } from "react";

import { FeedbackFields } from "@/components/ui/feedback-fields";
import { NameCursor } from "@/components/ui/name-cursor";

import { LanesScene } from "./lanes-scene";
import { TeamScene } from "./team-scene";
import styles from "./workflow.module.css";

interface WorkflowSceneProps {
  turn: number;
  onReport: () => void;
}

/** Everything the picture can show. The flow's `data-v` decides which parts are on screen. */
export function WorkflowScene({
  turn,
  onReport,
}: Readonly<WorkflowSceneProps>) {
  return (
    <div className={styles.scene}>
      <p className={styles.note}>
        “Just add an email”<small>a friend</small>
      </p>
      <div className={styles.plan}>
        <b>Feedback, the plan</b>
        <ul>
          <li>Missing item, wrong price or general</li>
          <li>The type changes the fields</li>
          <li>Phone, app version and time sent along</li>
        </ul>
      </div>
      <div className={styles.simulator}>
        <i />
        <i />
        <i />
        Simulator
      </div>
      <div className={styles.mockPhone}>
        <div className={styles.formScreen}>
          <h3>Feedback</h3>
          <FeedbackFields
            kindsClassName={styles.kinds}
            fieldsClassName={styles.fields}
          />
          <SendButton />
        </div>
        <div className={styles.productScreen}>
          <i className={styles.cardArt} />
          <i className={styles.textLine} />
          <i className={`${styles.textLine} ${styles.short}`} />
          <svg viewBox="0 0 200 60" aria-hidden="true">
            <path
              d="M2 46C30 50 36 20 62 24s34 26 60 14 34-34 76-30"
              fill="none"
              stroke="#f5f5f7"
              strokeWidth="3"
            />
          </svg>
          <button
            type="button"
            className={styles.reportButton}
            onClick={onReport}
          >
            Report a problem
          </button>
        </div>
      </div>
      <NameCursor
        className={styles.cursor}
        color="#ff8463"
        textColor="#15131f"
      />
      <TeamScene turn={turn} />
      <LanesScene turn={turn} />
      <p className={styles.liveBadge}>
        <b>Live</b>iOS and Android
      </p>
    </div>
  );
}

function SendButton() {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 1600);
    return () => clearTimeout(timer);
  }, [sent]);

  return (
    <button
      type="button"
      className={styles.sendButton}
      onClick={() => setSent(true)}
    >
      {sent ? "Thanks, got it" : "Send"}
    </button>
  );
}
