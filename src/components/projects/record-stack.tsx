import { records } from "@/content/records";

import { RecordDisc, RecordSleeve } from "./record-art";
import styles from "./record-stack.module.css";

/** From the back of the stack to the front. */
const stacked = [3, 1, 2, 4, 0].map((index) => records[index]);
const front = stacked.length - 1;

interface RecordStackProps {
  size: "large" | "small";
}

export function RecordStack({ size }: Readonly<RecordStackProps>) {
  return (
    <span className={`${styles.stack} ${styles[size]}`} aria-hidden="true">
      {stacked.map((record, index) => (
        <span
          key={record.title}
          className={`${styles.sleeve} ${styles[`sleeve${index}`]}`}
        >
          {index === front && (
            <span className={styles.disc}>
              <RecordDisc record={record} />
            </span>
          )}
          <RecordSleeve record={record} />
        </span>
      ))}
    </span>
  );
}
