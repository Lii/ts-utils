const UNITS = ["B", "KB", "MB", "GB", "TB", "PB"] as const;

/** Format a byte count as a short human-readable string, e.g. 1536 -> "1.5 KB". */
export function formatBytes(bytes: number, decimals = 1): string {
  if (!Number.isFinite(bytes) || bytes < 0) throw new RangeError("bytes must be a non-negative finite number");
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < UNITS.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${unit === 0 ? value : value.toFixed(decimals)} ${UNITS[unit]}`;
}
