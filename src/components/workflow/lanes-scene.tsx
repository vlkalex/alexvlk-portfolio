import styles from "./workflow.module.css";

const CARDS_ON_IPAD = 16;
const LANE_IS_RELEASED = 3;

interface LanesSceneProps {
  turn: number;
}

/** Two agents testing different features at once, each on its own simulator. */
export function LanesScene({ turn }: Readonly<LanesSceneProps>) {
  return (
    <div className={styles.lanes}>
      <div className={`${styles.lane} ${styles.phoneLane}`}>
        <b>Tester 1</b>
        <div className={styles.device}>
          <strong>Feedback</strong>
          <i />
          <i />
          <i />
          <u />
          <u />
          <u />
          <em />
          <TapCursor color="#3ddc97" />
        </div>
        <span>iPhone 17 Pro</span>
        <code>
          {turn === LANE_IS_RELEASED ? "lane release" : "lane acquire"}
        </code>
      </div>
      <div className={`${styles.lane} ${styles.tabletLane}`}>
        <b>Tester 2</b>
        <div className={styles.device}>
          <strong>Compact view</strong>
          <div>
            {Array.from({ length: CARDS_ON_IPAD }, (_, index) => (
              <i key={index} />
            ))}
          </div>
          <TapCursor color="#ffcb3d" />
        </div>
        <span>iPad Pro 13</span>
        <code>lane acquire</code>
      </div>
      <div className={`${styles.lane} ${styles.ownLane}`}>
        <b>Me</b>
        <div className={styles.device}>
          <svg viewBox="0 0 40 48" aria-hidden="true">
            <path
              d="M10 22v-8a10 10 0 0 1 20 0v8"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
            />
            <rect
              x="3"
              y="20"
              width="34"
              height="26"
              rx="7"
              fill="currentColor"
            />
          </svg>
        </div>
        <span>My simulators</span>
        <code>off limits</code>
      </div>
      <p className={styles.blocked}>Not your lane</p>
    </div>
  );
}

function TapCursor({ color }: Readonly<{ color: string }>) {
  return (
    <svg className={styles.tap} viewBox="0 0 30 40" aria-hidden="true">
      <path
        d="M4 3l9 27 6-11 12-5z"
        fill={color}
        stroke="#15131f"
        strokeWidth="2"
      />
    </svg>
  );
}
