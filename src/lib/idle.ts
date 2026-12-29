/** Runs `task` once the page has loaded and the browser has nothing better to do. Returns a way to cancel it. */
export function whenIdle(task: () => void) {
  const controller = new AbortController();
  const { signal } = controller;
  const run = () => {
    if (!signal.aborted) task();
  };
  const wait = () => {
    // Safari doesn't have requestIdleCallback.
    if ("requestIdleCallback" in window) {
      requestIdleCallback(run, { timeout: 1500 });
    } else {
      setTimeout(run, 200);
    }
  };
  if (document.readyState === "complete") wait();
  else addEventListener("load", wait, { once: true, signal });
  return () => controller.abort();
}
