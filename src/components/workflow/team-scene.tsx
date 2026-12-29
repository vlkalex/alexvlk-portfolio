import { useState } from "react";

import { agents, turns } from "@/content/workflow";
import type { AgentRole } from "@/content/workflow";

import styles from "./workflow.module.css";

interface TeamSceneProps {
  turn: number;
}

/** Slices of work moving between the agents. */
export function TeamScene({ turn }: Readonly<TeamSceneProps>) {
  const [asked, setAsked] = useState<{ role: AgentRole; turn: number }>();
  const now = Math.min(turn, turns.length - 1);
  const { role: busyRole, note } = turns[now];
  const askedRole = asked?.turn === turn ? asked.role : undefined;
  const job = agents.find(({ role }) => role === (askedRole ?? busyRole))?.job;

  return (
    <div className={styles.team}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 10V36M50 36C50 52 25 48 25 64M50 36C50 52 75 48 75 64" />
      </svg>
      {agents.map(({ role, name, status }) => (
        <button
          key={role}
          type="button"
          data-a={role}
          data-busy={role === busyRole}
          onClick={() => setAsked({ role, turn })}
        >
          {name}
          <small>{status[now]}</small>
        </button>
      ))}
      <i className={styles.slice}>Form</i>
      <i className={styles.slice}>Fields</i>
      <i className={styles.slice}>Device</i>
      <p className={styles.job} aria-live="polite">
        {askedRole ? job : (note ?? job)}
      </p>
    </div>
  );
}
