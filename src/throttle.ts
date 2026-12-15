/** Run `fn` at most once per `interval` ms; calls in between are dropped. */
export function throttle<A extends unknown[]>(fn: (...args: A) => void, interval: number) {
  let last = -Infinity;
  return (...args: A): void => {
    const now = Date.now();
    if (now - last >= interval) {
      last = now;
      fn(...args);
    }
  };
}
