const attempts = new Map<string, number[]>();
const WINDOW = 60_000;
const LIMIT = 3;

export function allowRequest(key: string) {
  const now = Date.now();
  const current = (attempts.get(key) || []).filter((time) => now - time < WINDOW);
  if (current.length >= LIMIT) return false;
  current.push(now);
  attempts.set(key, current);
  return true;
}
