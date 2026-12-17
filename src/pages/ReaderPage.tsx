import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CloseIcon } from '../components/Icons';
import { getBook } from '../data/books';
import { usePageTitle } from '../lib/usePageTitle';
import { ContentsDrawer } from '../reader/ContentsDrawer';
import { FlipReader, type FlipReaderHandle } from '../reader/FlipReader';
import { openPdfDocument, readOutline, readPageAspect, type OutlineEntry, type ReaderDocument } from '../reader/pdf';
import { readRecord, writeRecord } from '../reader/readingRecord';
import { ReadingToolbar } from '../reader/ReadingToolbar';

type Status = 'loading' | 'ready' | 'error';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const snapToSpread = (page: number, pageCount: number) => {
  const safe = clamp(page, 1, pageCount);
  const spread = Math.floor((safe - 1) / 2);
  return Math.min(pageCount, spread * 2 + 1);
};

export function ReaderPage() {
  const { slug } = useParams<{ slug: string }>();
  const book = slug ? getBook(slug) : undefined;

  usePageTitle(book ? `Reading ${book.title}` : 'Reader');

  const rootRef = useRef<HTMLDivElement | null>(null);
  const readerRef = useRef<FlipReaderHandle | null>(null);
  const docRef = useRef<ReaderDocument | null>(null);
  const twoUpRef = useRef(false);

  const [doc, setDoc] = useState<ReaderDocument | null>(null);
  const [pageCount, setPageCount] = useState(0);
  const [pageAspect, setPageAspect] = useState(2 / 3);
  const [status, setStatus] = useState<Status>('loading');
  const [message, setMessage] = useState('');
  const [attempt, setAttempt] = useState(0);

  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [bookmark, setBookmark] = useState<number | null>(null);
  const [resumePage, setResumePage] = useState<number | null>(null);
  const [outline, setOutline] = useState<OutlineEntry[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  const [twoUp, setTwoUp] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 900px)').matches,
  );
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);

  twoUpRef.current = twoUp;

  // Body scroll lock while the reader is open
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  // Device width drives the single / spread layout
  useEffect(() => {
    const media = window.matchMedia('(min-width: 900px)');
    const onChange = () => setTwoUp(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Fullscreen availability
  useEffect(() => {
    setCanFullscreen(Boolean(document.fullscreenEnabled));
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  // Load the PDF, restore the saved reading position
  useEffect(() => {
    if (!book) return;

    let active = true;
    setStatus('loading');
    setMessage('');
    setDoc(null);
    setOutline([]);
    setDrawerOpen(false);

    openPdfDocument(book.pdf)
      .then(async (loaded) => {
        if (!active) {
          loaded.destroy().catch(() => undefined);
          return;
        }

        const count = loaded.numPages;
        const ratio = await readPageAspect(loaded);

        if (!active) {
          loaded.destroy().catch(() => undefined);
          return;
        }

        const record = readRecord(book.id);
        const resume = record ? clamp(record.page, 1, count) : 1;
        const start = twoUpRef.current ? snapToSpread(resume, count) : resume;

        docRef.current = loaded;
        setDoc(loaded);
        setPageCount(count);
        setPageAspect(ratio);
        setPage(start);
        setBookmark(record?.bookmark ? clamp(record.bookmark, 1, count) : null);
        setResumePage(resume > 1 ? resume : null);
        setStatus('ready');

        readOutline(loaded)
          .then((entries) => {
            if (active) setOutline(entries);
          })
          .catch(() => undefined);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setStatus('error');
        setMessage(
          error instanceof Error
            ? error.message
            : 'The PDF did not load. Check the file and try again.',
        );
      });

    return () => {
      active = false;
    };
  }, [book, attempt]);

  // Release the document when leaving the reader
  useEffect(
    () => () => {
      docRef.current?.destroy().catch(() => undefined);
      docRef.current = null;
    },
    [],
  );

  // Keep the displayed page aligned to a spread when the layout changes
  useEffect(() => {
    if (status !== 'ready' || pageCount === 0) return;
    setPage((current) => (twoUp ? snapToSpread(current, pageCount) : current));
  }, [twoUp, status, pageCount]);

  // Persist progress and bookmarks per book
  useEffect(() => {
    if (!book || !doc || status !== 'ready') return;
    writeRecord(book.id, { page, bookmark, updatedAt: Date.now() });
  }, [book, doc, status, page, bookmark]);

  const toggleBookmark = useCallback(() => {
    setBookmark((current) => {
      const covers = twoUp ? [page, page + 1] : [page];
      return current !== null && covers.includes(current) ? null : page;
    });
  }, [page, twoUp]);

  const zoomIn = useCallback(() => {
    setZoom((value) => Math.min(2.5, Number((value + 0.25).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((value) => Math.max(1, Number((value - 0.25).toFixed(2))));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (rootRef.current) {
        await rootRef.current.requestFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by the browser
    }
  }, []);

  const openContents = useCallback(() => setDrawerOpen(true), []);
  const closeContents = useCallback(() => setDrawerOpen(false), []);

  const jumpToPage = useCallback((target: number) => {
    readerRef.current?.jumpTo(target);
    setDrawerOpen(false);
  }, []);

  // Keyboard reading controls
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (drawerOpen) {
        if (event.key === 'Escape') {
          event.preventDefault();
          setDrawerOpen(false);
        }
        return;
      }

      switch (event.key) {
        case 'ArrowRight':
        case 'PageDown':
          event.preventDefault();
          readerRef.current?.next();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          event.preventDefault();
          readerRef.current?.prev();
          break;
        case '+':
        case '=':
          event.preventDefault();
          zoomIn();
          break;
        case '-':
          event.preventDefault();
          zoomOut();
          break;
        case 'b':
        case 'B':
          event.preventDefault();
          toggleBookmark();
          break;
        case 'f':
        case 'F':
          event.preventDefault();
          void toggleFullscreen();
          break;
        case 'Escape':
          if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => undefined);
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, zoomIn, zoomOut, toggleBookmark, toggleFullscreen]);

  if (!book) {
    return (
      <div className="reader reader--message" ref={rootRef}>
        <div className="reader__dialog">
          <p className="eyebrow eyebrow--gold">Book not found</p>
          <h1 className="h2 reader__dialog-title">This book is not on the shelf.</h1>
          <p className="reader__status-note">
            The reader opens one of the four books in the library. Return there and choose a title.
          </p>
          <Link to="/books" className="btn btn--cream">
            Browse the library
          </Link>
        </div>
      </div>
    );
  }

  const bookmarked = bookmark !== null && (bookmark === page || (twoUp && bookmark === page + 1));

  return (
    <div className="reader" ref={rootRef}>
      <ReadingToolbar
        book={book}
        page={page}
        pageCount={pageCount}
        twoUp={twoUp}
        zoom={zoom}
        busy={busy}
        bookmarked={bookmarked}
        bookmarkPage={bookmark}
        fullscreen={fullscreen}
        canFullscreen={canFullscreen}
        onPrev={() => readerRef.current?.prev()}
        onNext={() => readerRef.current?.next()}
        onZoomIn={zoomIn}
        onZoomOut={zoomOut}
        onToggleBookmark={toggleBookmark}
        onJumpToBookmark={() => {
          if (bookmark) readerRef.current?.jumpTo(bookmark);
        }}
        onOpenContents={openContents}
        onToggleFullscreen={() => {
          void toggleFullscreen();
        }}
      />

      <div className="reader__stage" aria-busy={busy}>
        {status === 'loading' ? (
          <div className="reader__status" role="status">
            <span className="reader__spinner" aria-hidden="true" />
            <p className="reader__status-title">Opening the book…</p>
            <p className="reader__status-note">Rendering the first pages of the sample edition.</p>
          </div>
        ) : null}

        {status === 'error' ? (
          <div className="reader__status">
            <p className="eyebrow eyebrow--gold">The book could not be opened</p>
            <h1 className="h3 reader__dialog-title">We could not load this PDF.</h1>
            <p className="reader__status-note">{message}</p>
            <div className="actions reader__status-actions">
              <button
                type="button"
                className="btn btn--cream btn--small"
                onClick={() => setAttempt((value) => value + 1)}
              >
                Try again
              </button>
              <a href={book.pdf} download className="btn btn--light btn--small">
                Download the PDF
              </a>
              <Link to={`/books/${book.slug}`} className="btn btn--light btn--small">
                Back to the book
              </Link>
            </div>
          </div>
        ) : null}

        {status === 'ready' && doc ? (
          <FlipReader
            ref={readerRef}
            doc={doc}
            pageCount={pageCount}
            page={page}
            pageAspect={pageAspect}
            twoUp={twoUp}
            zoom={zoom}
            onPageChange={setPage}
            onBusyChange={setBusy}
          />
        ) : null}

        {resumePage && status === 'ready' ? (
          <div className="reader__resume" role="status">
            <span>Resumed on page {resumePage}</span>
            <button
              type="button"
              onClick={() => {
                setPage(1);
                setResumePage(null);
              }}
            >
              Start from the beginning
            </button>
            <button
              type="button"
              className="reader__resume-close"
              onClick={() => setResumePage(null)}
              aria-label="Dismiss resume notice"
            >
              <CloseIcon size={13} />
            </button>
          </div>
        ) : null}
      </div>

      {drawerOpen && doc ? (
        <ContentsDrawer
          doc={doc}
          pageCount={pageCount}
          currentPage={page}
          book={book}
          outline={outline}
          onSelect={jumpToPage}
          onClose={closeContents}
        />
      ) : null}
    </div>
  );
}
