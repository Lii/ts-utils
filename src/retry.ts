export interface RetryOptions {
  attempts?: number;
  delayMs?: number;
  factor?: number;
}

/** Retry an async task with exponential backoff, rethrowing the last error. */
export async function retry<T>(task: () => Promise<T>, options: RetryOptions = {}): Promise<T> {
  const { attempts = 3, delayMs = 200, factor = 2 } = options;
  let wait = delayMs;
  let lastError: unknown;
  for (let i = 0; i < attempts; i++) {
    try {
      return await task();
    } catch (error) {
      lastError = error;
      if (i < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, wait));
        wait *= factor;
      }
    }
  }
  throw lastError;
}
