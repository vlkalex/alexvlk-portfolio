"use client";

import { useState } from "react";

import { records } from "@/content/records";

import styles from "./project-detail.module.css";
import { RecordDisc, RecordSleeve } from "./record-art";

/** A crate to flip through, with the front record sliding out of its sleeve to play. */
export function RecordPlayer() {
  const [front, setFront] = useState(0);
  const [playing, setPlaying] = useState(false);
  const { title, artist } = records[front % records.length];
  const crate = records.map((_, place) => ({
    place,
    record: records[(front + place) % records.length],
  }));

  return (
    <div className={styles.player}>
      <div className={styles.crate} aria-hidden="true">
        {crate.toReversed().map(({ place, record }) => (
          <div
            key={place === 0 ? `front ${front}` : place}
            className={`${styles.record} ${styles[`place${place}`]} ${place === 0 && front > 0 ? styles.arriving : ""}`}
          >
            {place === 0 && (
              <div
                className={`${styles.disc} ${playing ? styles.playing : ""}`}
              >
                <RecordDisc record={record} />
              </div>
            )}
            <RecordSleeve record={record} />
          </div>
        ))}
      </div>
      <p aria-live="polite">
        <b>{title}</b>
        <span>{artist}</span>
      </p>
      <div className={styles.playerButtons}>
        <button type="button" onClick={() => setPlaying(!playing)}>
          {playing ? "Pause" : "Play"}
        </button>
        <button type="button" onClick={() => setFront(front + 1)}>
          Next record
        </button>
      </div>
      <small>I made up these records for the design.</small>
    </div>
  );
}
