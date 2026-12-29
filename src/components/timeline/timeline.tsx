import { timeline } from "@/content/timeline";

import { ProgressLine } from "./progress-line";
import { TimelineItem } from "./timeline-item";
import styles from "./timeline.module.css";

export function Timeline() {
  return (
    <section id="road" className={styles.road}>
      <div className="wide">
        <h2>How I got here</h2>
        <div className={styles.track}>
          <ProgressLine />
          <ol>
            {timeline.map((stop) => (
              <TimelineItem key={stop.title} stop={stop} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
