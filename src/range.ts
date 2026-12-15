/** Numbers from `start` up to but not including `end`, stepping by `step`. */
export function range(start: number, end: number, step = 1): number[] {
  if (step === 0) throw new RangeError("step must not be zero");
  const out: number[] = [];
  if (step > 0) for (let n = start; n < end; n += step) out.push(n);
  else for (let n = start; n > end; n += step) out.push(n);
  return out;
}
