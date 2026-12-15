/** Copy an object without the listed keys. */
export function omit<T extends object, K extends keyof T>(source: T, keys: readonly K[]): Omit<T, K> {
  const out = { ...source } as T;
  for (const key of keys) delete out[key];
  return out as Omit<T, K>;
}
