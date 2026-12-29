import { useEffect, useReducer } from "react";

import { beats } from "@/content/workflow";
import type { Reply, SceneView } from "@/content/workflow";
import { prefersReducedMotion } from "@/lib/motion";

const READING_TIME = 900;

interface State {
  beat: number;
  /** How many replies of this beat are already in the chat. */
  shown: number;
  /** An agent is typing the next reply. */
  typing: boolean;
  /** Trying the finished button takes the picture back to the form. */
  triesForm: boolean;
}

type Action =
  | { type: "send" }
  | { type: "advance" }
  | { type: "jump"; beat: number }
  | { type: "try-form" };

export interface Message extends Reply {
  id: string;
  byAlex: boolean;
}

const finished = (beat: number): State => ({
  beat,
  shown: beats[beat].replies.length,
  typing: false,
  triesForm: false,
});

function reduce(state: State, action: Action): State {
  switch (action.type) {
    case "send":
      return { beat: state.beat + 1, shown: 0, typing: true, triesForm: false };
    case "advance":
      return state.typing
        ? { ...state, shown: state.shown + 1, typing: false }
        : { ...state, typing: true };
    case "jump":
      return finished(action.beat);
    case "try-form":
      return { ...state, triesForm: true };
  }
}

function toMessages({ beat, shown }: State): Message[] {
  return beats
    .slice(0, beat + 1)
    .flatMap(({ message, replies }, index) => [
      { id: `${index}`, text: message, byAlex: true },
      ...replies
        .slice(0, index === beat ? shown : undefined)
        .map((reply, i) => ({ ...reply, id: `${index}-${i}`, byAlex: false })),
    ]);
}

export function useWorkflow() {
  const [state, dispatch] = useReducer(reduce, 0, finished);
  const { beat, shown, typing, triesForm } = state;
  const { replies } = beats[beat];
  const busy = shown < replies.length;

  useEffect(() => {
    if (!busy) return;
    const delay = prefersReducedMotion() ? 0 : READING_TIME;
    const timer = setTimeout(() => dispatch({ type: "advance" }), delay);
    return () => clearTimeout(timer);
  }, [busy, shown, typing]);

  // The picture changes together with the first reply, not when Alex sends the message.
  const pictured = shown > 0 ? beat : beat - 1;
  const lastTurn = beats[pictured].replies.length - 1;
  const view: SceneView = triesForm ? "sim" : beats[pictured].view;
  const nextMessage = beats[beat + 1]?.message;

  return {
    view,
    beat: pictured,
    /** The reply that the picture is at. */
    turn: shown > 0 ? Math.min(typing ? shown : shown - 1, lastTurn) : lastTurn,
    messages: toMessages(state),
    typingAgent: typing ? replies[shown] : undefined,
    busy,
    nextMessage: busy ? undefined : nextMessage,
    canSend: nextMessage !== undefined,
    send() {
      if (busy) dispatch({ type: "jump", beat });
      else if (nextMessage) dispatch({ type: "send" });
      else dispatch({ type: "jump", beat: 0 });
    },
    jump: (to: number) => dispatch({ type: "jump", beat: to }),
    tryForm: () => dispatch({ type: "try-form" }),
  };
}
