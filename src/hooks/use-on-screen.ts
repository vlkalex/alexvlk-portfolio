import { useEffect, useState } from "react";
import type { RefObject } from "react";

interface OnScreenOptions {
  /** Grows or shrinks the part of the screen that counts, as in IntersectionObserver. */
  rootMargin?: string;
  /** Only watch on devices that match this media query. */
  media?: string;
}

export function useOnScreen(
  ref: RefObject<Element | null>,
  { rootMargin = "0px", media = "all" }: OnScreenOptions = {},
) {
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    if (!ref.current || !matchMedia(media).matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { rootMargin },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, rootMargin, media]);

  return onScreen;
}
