export class Cache {
  private cache = new Map<string, unknown>();
  constructor() {}
  add<T>(key: string, val: T): void {
    this.cache.set(key, val);
  }
  get<T>(url: string): T | undefined {
    return this.cache.get(url) as T | undefined;
  }
}
