export function createCache<Value>({ lifetime, maxEntries }: { lifetime: number; maxEntries: number }) {
  const entries = new Map<string, { value: Value; expiresAt: number }>();

  return {
    get(key: string): Value | undefined {
      const entry = entries.get(key);
      return entry && entry.expiresAt > Date.now() ? entry.value : undefined;
    },
    set(key: string, value: Value) {
      entries.delete(key);
      entries.set(key, { value, expiresAt: Date.now() + lifetime });
      if (entries.size > maxEntries) {
        const [oldestKey] = entries.keys();
        entries.delete(oldestKey);
      }
    },
  };
}

export function createRateLimit({ maxCalls, period }: { maxCalls: number; period: number }) {
  const callTimes = new Map<string, number[]>();

  function removeOldCalls(now: number) {
    for (const [address, times] of callTimes) {
      const recent = times.filter((time) => time > now - period);
      if (recent.length > 0) callTimes.set(address, recent);
      else callTimes.delete(address);
    }
  }

  return function allowCall(address: string): boolean {
    const now = Date.now();
    removeOldCalls(now);

    const recent = callTimes.get(address) ?? [];
    if (recent.length >= maxCalls) return false;

    callTimes.set(address, [...recent, now]);
    return true;
  };
}
