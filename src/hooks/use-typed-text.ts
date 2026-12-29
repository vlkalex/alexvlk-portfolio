import { useEffect, useState } from "react";

import { prefersReducedMotion } from "@/lib/motion";

const LETTER_DELAY = 14;

/** Types `text` out one letter at a time. Give the component a new key to start over. */
export function useTypedText(text: string) {
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (length >= text.length) return;
    const calm = prefersReducedMotion();
    const timer = setTimeout(
      () => setLength(calm ? text.length : length + 1),
      calm ? 0 : LETTER_DELAY,
    );
    return () => clearTimeout(timer);
  }, [length, text]);

  return text.slice(0, length);
}
