"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

import { feedbackKinds } from "@/content/feedback";

import styles from "./feedback-fields.module.css";

interface FeedbackFieldsProps {
  kindsClassName?: string;
  fieldsClassName?: string;
}

export function FeedbackFields({
  kindsClassName = "",
  fieldsClassName = "",
}: Readonly<FeedbackFieldsProps>) {
  const [kind, setKind] = useState(feedbackKinds[0]);

  return (
    <>
      <div
        className={`${styles.kinds} ${kindsClassName}`}
        role="group"
        aria-label="Feedback type"
      >
        {feedbackKinds.map((option) => (
          <button
            key={option.name}
            type="button"
            aria-pressed={option === kind}
            onClick={() => setKind(option)}
          >
            {option.name}
          </button>
        ))}
      </div>
      <ul className={`${styles.fields} ${fieldsClassName}`}>
        {kind.fields.map((field, index) => (
          <li
            key={`${kind.name} ${field}`}
            style={{ "--i": index } as CSSProperties}
          >
            {field}
          </li>
        ))}
      </ul>
    </>
  );
}
