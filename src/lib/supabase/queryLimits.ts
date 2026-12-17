// src/lib/supabase/queryLimits.ts
export const QUERY_LIMITS = {
  classesPerUser: 100,
  rptItemsPerClass: 250,
  maxPaginationPages: 25,
} as const;

export interface RangeWindow {
  from: number;
  to: number;
  pageSize: number;
}

export function buildBoundedRange(
  pageIndex: number,
  pageSize: number,
): RangeWindow {
  const safePage = Math.max(0, Math.floor(pageIndex));
  const safeSize = Math.max(1, Math.min(pageSize, 1000));
  const from = safePage * safeSize;
  const to = from + safeSize - 1;
  return { from, to, pageSize: safeSize };
}

export async function fetchAllBoundedPages<TRow>(params: {
  pageSize: number;
  maxPages?: number;
  fetchPage: (range: RangeWindow) => Promise<{
    rows: readonly TRow[];
    errorMessage: string | null;
  }>;
  errorPrefix: string;
}): Promise<TRow[]> {
  const maxPages = params.maxPages ?? QUERY_LIMITS.maxPaginationPages;

  async function readPage(pageIndex: number, acc: TRow[]): Promise<TRow[]> {
    if (pageIndex >= maxPages) {
      return acc;
    }

    const range = buildBoundedRange(pageIndex, params.pageSize);
    const { rows, errorMessage } = await params.fetchPage(range);

    if (errorMessage) {
      throw new Error(`${params.errorPrefix}:${errorMessage}`);
    }

    if (rows.length === 0) {
      return acc;
    }

    const nextAcc = [...acc, ...rows];

    if (rows.length < range.pageSize) {
      return nextAcc;
    }

    return readPage(pageIndex + 1, nextAcc);
  }

  return readPage(0, []);
}