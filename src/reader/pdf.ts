import * as pdfjs from 'pdfjs-dist';
import type { PDFDocumentProxy } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export type ReaderDocument = PDFDocumentProxy;

export type OutlineEntry = {
  id: string;
  title: string;
  page: number;
  depth: number;
};

/** Open a PDF without evaluating embedded JavaScript. */
export async function openPdfDocument(url: string): Promise<ReaderDocument> {
  const task = pdfjs.getDocument({ url });
  return task.promise;
}

/** The natural width/height ratio of the first page. */
export async function readPageAspect(doc: ReaderDocument): Promise<number> {
  const page = await doc.getPage(1);
  const viewport = page.getViewport({ scale: 1 });
  const aspect = viewport.width / viewport.height;
  page.cleanup();
  return Number.isFinite(aspect) && aspect > 0.2 ? aspect : 2 / 3;
}

// Rendering cache

const MAX_CACHED_PAGES = 28;
const caches = new WeakMap<ReaderDocument, Map<string, Promise<HTMLCanvasElement>>>();

function cacheFor(doc: ReaderDocument): Map<string, Promise<HTMLCanvasElement>> {
  let cache = caches.get(doc);
  if (!cache) {
    cache = new Map();
    caches.set(doc, cache);
  }
  return cache;
}

async function renderPage(doc: ReaderDocument, pageNumber: number, width: number) {
  const page = await doc.getPage(pageNumber);
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: width / base.width });

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(viewport.width));
  canvas.height = Math.max(1, Math.round(viewport.height));

  const context = canvas.getContext('2d', { alpha: false });
  if (!context) {
    throw new Error('This browser could not provide a canvas for the page.');
  }

  context.fillStyle = '#fbf7ef';
  context.fillRect(0, 0, canvas.width, canvas.height);

  await page.render({ canvas, canvasContext: context, viewport }).promise;
  page.cleanup();
  return canvas;
}

/** Render (or reuse) a page at a fixed pixel width. */
export function loadPageCanvas(
  doc: ReaderDocument,
  pageNumber: number,
  pixelWidth: number,
): Promise<HTMLCanvasElement> {
  const width = Math.round(Math.min(3200, Math.max(160, pixelWidth)));
  const cache = cacheFor(doc);
  const key = `${pageNumber}@${width}`;

  const existing = cache.get(key);
  if (existing) return existing;

  const promise = renderPage(doc, pageNumber, width).catch((error: unknown) => {
    cache.delete(key);
    throw error;
  });

  cache.set(key, promise);

  if (cache.size > MAX_CACHED_PAGES) {
    const oldest = cache.keys().next().value;
    if (typeof oldest === 'string') cache.delete(oldest);
  }

  return promise;
}

/** Warm the cache for pages that are about to be seen. */
export function prefetchPages(doc: ReaderDocument, pages: number[], pixelWidth: number) {
  for (const pageNumber of pages) {
    if (pageNumber < 1 || pageNumber > doc.numPages) continue;
    loadPageCanvas(doc, pageNumber, pixelWidth).catch(() => {
      // prefetching is best-effort
    });
  }
}

// Outline / table of contents

type RawOutlineItem = {
  title: string;
  dest: unknown;
  items?: RawOutlineItem[];
};

export async function readOutline(doc: ReaderDocument): Promise<OutlineEntry[]> {
  let outline: RawOutlineItem[] | null = null;

  try {
    outline = (await doc.getOutline()) as unknown as RawOutlineItem[] | null;
  } catch {
    return [];
  }

  if (!outline || outline.length === 0) return [];

  const entries: OutlineEntry[] = [];

  const resolvePage = async (dest: unknown): Promise<number | null> => {
    try {
      let target = dest;
      if (typeof target === 'string') {
        target = await doc.getDestination(target);
      }
      if (Array.isArray(target) && target.length > 0) {
        const first = target[0] as Parameters<ReaderDocument['getPageIndex']>[0];
        const index = await doc.getPageIndex(first);
        return index + 1;
      }
    } catch {
      return null;
    }
    return null;
  };

  const walk = async (items: RawOutlineItem[], depth: number) => {
    for (const item of items) {
      const page = await resolvePage(item.dest);
      if (page) {
        entries.push({
          id: `${depth}-${entries.length}`,
          title: item.title,
          page,
          depth,
        });
      }
      if (item.items?.length) await walk(item.items, depth + 1);
    }
  };

  await walk(outline.slice(0, 24), 0);
  return entries;
}
