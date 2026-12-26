export function pickWithoutRecentRepeat<T extends { id: string }>(
  items: T[],
  recentIds: string[],
): T {
  if (items.length === 0) {
    throw new Error('Cannot pick from empty list');
  }
  if (items.length === 1) {
    return items[0];
  }

  const maxHistory = Math.min(recentIds.length, Math.max(1, items.length - 1));
  const blocked = new Set(recentIds.slice(0, maxHistory));
  const candidates = items.filter((item) => !blocked.has(item.id));
  const pool = candidates.length > 0 ? candidates : items;
  return pool[Math.floor(Math.random() * pool.length)];
}
