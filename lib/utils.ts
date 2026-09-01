export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** "01", "02", ... from a zero-based index. */
export function pad(n: number) {
  return String(n + 1).padStart(2, "0");
}
