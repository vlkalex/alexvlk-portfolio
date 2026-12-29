import { useEffect, useRef } from "react";

import { useTypedText } from "@/hooks/use-typed-text";

import type { useWorkflow } from "./use-workflow";
import styles from "./workflow.module.css";

interface WorkflowChatProps {
  workflow: ReturnType<typeof useWorkflow>;
  onSend: () => void;
}

export function WorkflowChat({
  workflow: { messages, typingAgent, nextMessage, canSend, busy },
  onSend,
}: Readonly<WorkflowChatProps>) {
  const log = useRef<HTMLDivElement>(null);
  const isTyping = typingAgent !== undefined;

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages.length, isTyping]);

  let action = canSend ? "Send" : "Start again";
  if (busy) action = "Skip";

  return (
    <div className={styles.chat}>
      <div
        ref={log}
        className={styles.log}
        role="log"
        tabIndex={0}
        aria-label="Chat between Alex and an AI agent"
      >
        {messages.map(({ id, byAlex, from, text }) => (
          <p
            key={id}
            className={byAlex ? styles.me : styles.agent}
            data-who={from}
          >
            {from ? (
              <b>{from}</b>
            ) : (
              <span className="sr-only">{byAlex ? "Alex: " : "Agent: "}</span>
            )}
            {text}
          </p>
        ))}
        {typingAgent && (
          <p
            className={`${styles.agent} ${styles.typing}`}
            data-who={typingAgent.from}
          >
            {typingAgent.from && <b>{typingAgent.from}</b>}
          </p>
        )}
      </div>
      <div className={styles.composer}>
        <p>{nextMessage && <Draft key={nextMessage} text={nextMessage} />}</p>
        <button type="button" onClick={onSend}>
          {action}
        </button>
      </div>
    </div>
  );
}

function Draft({ text }: Readonly<{ text: string }>) {
  return <span>{useTypedText(text)}</span>;
}
