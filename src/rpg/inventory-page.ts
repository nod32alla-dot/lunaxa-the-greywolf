export interface InventoryPage<T> {
  page: number;
  pageCount: number;
  items: T[];
  hasPrevious: boolean;
  hasNext: boolean;
}

/** Returns a bounded page without changing the caller's inventory array. */
export function getInventoryPage<T>(items: readonly T[], requestedPage: number, pageSize = 7): InventoryPage<T> {
  const safeSize = Number.isFinite(pageSize) && pageSize >= 1 ? Math.floor(pageSize) : 7;
  const pageCount = Math.max(1, Math.ceil(items.length / safeSize));
  const numericPage = Number.isFinite(requestedPage) ? Math.floor(requestedPage) : 0;
  const page = Math.max(0, Math.min(pageCount - 1, numericPage));
  return {
    page,
    pageCount,
    items: items.slice(page * safeSize, (page + 1) * safeSize),
    hasPrevious: page > 0,
    hasNext: page < pageCount - 1,
  };
}
