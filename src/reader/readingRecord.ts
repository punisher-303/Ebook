export type ReadingRecord = {
  page: number;
  bookmark: number | null;
  updatedAt: number;
};

const PREFIX = 'baby-kattackal:reading:';

function keyFor(bookId: string) {
  return `${PREFIX}${bookId}`;
}

export function readRecord(bookId: string): ReadingRecord | null {
  try {
    const raw = window.localStorage.getItem(keyFor(bookId));
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<ReadingRecord> | null;
    if (!parsed || typeof parsed.page !== 'number' || !Number.isFinite(parsed.page)) {
      return null;
    }

    return {
      page: Math.max(1, Math.round(parsed.page)),
      bookmark:
        typeof parsed.bookmark === 'number' && Number.isFinite(parsed.bookmark)
          ? Math.max(1, Math.round(parsed.bookmark))
          : null,
      updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function writeRecord(bookId: string, record: ReadingRecord) {
  try {
    window.localStorage.setItem(keyFor(bookId), JSON.stringify(record));
  } catch {
    // storage can be unavailable, e.g. private browsing quotas
  }
}

export function hasRecord(bookId: string): boolean {
  return readRecord(bookId) !== null;
}
