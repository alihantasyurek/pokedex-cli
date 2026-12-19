export class Cache {
  private cache = new Map<string, CacheEntry<unknown>>();
  private reapIntervalId: NodeJS.Timeout | undefined;

  constructor(private interval: number) {
    this.reapIntervalId = setInterval(() => this.reap(), interval);
  }
  add<T>(key: string, val: T): void {
    this.cache.set(key, { val, createdAt: Date.now() });
  }
  get<T>(url: string): T | undefined {
    return this.cache.get(url)?.val as T | undefined;
  }

  private reap() {
    for (const [key, value] of this.cache) {
      const timePassed = Date.now() - value.createdAt;
      if (timePassed > this.interval) {
        this.cache.delete(key);
      }
    }
  }

  stopReadLoop() {
    clearInterval(this.reapIntervalId);
    this.reapIntervalId = undefined;
  }
}

export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};
