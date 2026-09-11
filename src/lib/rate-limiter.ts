export interface RateLimiter {
  isAllowed(key: string): Promise<boolean>;
}

// In-memory fallback rate limiter for single instance or local development
class MemoryRateLimiter implements RateLimiter {
  private hits = new Map<string, number[]>();
  private windowMs: number;
  private maxHits: number;

  constructor(windowMs = 60000, maxHits = 3) {
    this.windowMs = windowMs;
    this.maxHits = maxHits;
  }

  async isAllowed(key: string): Promise<boolean> {
    const now = Date.now();
    const timestamps = this.hits.get(key) || [];
    const recentTimestamps = timestamps.filter((ts) => now - ts < this.windowMs);

    if (recentTimestamps.length >= this.maxHits) {
      return false;
    }

    recentTimestamps.push(now);
    this.hits.set(key, recentTimestamps);
    return true;
  }
}

// Production Rate Limiter factory with KV/Redis capability hook
export function createRateLimiter(): RateLimiter {
  // If a production KV or Redis provider is configured via env, it can be attached here
  return new MemoryRateLimiter(60000, 3);
}

export const defaultRateLimiter = createRateLimiter();
