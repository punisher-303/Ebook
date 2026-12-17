import { Link } from 'react-router-dom';
import {
  ArrowLeftIcon,
  BookmarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CollapseIcon,
  DownloadIcon,
  ExpandIcon,
  ListIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from '../components/Icons';
import { author } from '../data/author';
import type { Book } from '../data/books';

type ReadingToolbarProps = {
  book: Book;
  page: number;
  pageCount: number;
  twoUp: boolean;
  zoom: number;
  busy: boolean;
  bookmarked: boolean;
  bookmarkPage: number | null;
  fullscreen: boolean;
  canFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onToggleBookmark: () => void;
  onJumpToBookmark: () => void;
  onOpenContents: () => void;
  onToggleFullscreen: () => void;
};

export function ReadingToolbar({
  book,
  page,
  pageCount,
  twoUp,
  zoom,
  busy,
  bookmarked,
  bookmarkPage,
  fullscreen,
  canFullscreen,
  onPrev,
  onNext,
  onZoomIn,
  onZoomOut,
  onToggleBookmark,
  onJumpToBookmark,
  onOpenContents,
  onToggleFullscreen,
}: ReadingToolbarProps) {
  const lastVisible = twoUp ? Math.min(page + 1, pageCount) : page;
  const canPrev = page > 1;
  const canNext = twoUp ? lastVisible < pageCount : page < pageCount;
  const label =
    twoUp && lastVisible !== page
      ? `Pages ${page}–${lastVisible} of ${pageCount}`
      : `Page ${page} of ${pageCount}`;
  const progress = Math.min(100, Math.max(0, (lastVisible / Math.max(1, pageCount)) * 100));

  return (
    <>
      <header className="reader__bar reader__bar--top">
        <div className="reader__bar-left">
          <Link
            to={`/books/${book.slug}`}
            className="reader__icon-btn reader__back"
            aria-label="Back to the book details"
          >
            <ArrowLeftIcon size={18} />
            <span className="reader__back-label">Book</span>
          </Link>

          <div className="reader__identity">
            <span className="reader__title">{book.title}</span>
            <span className="reader__author">{author.name} · sample edition</span>
          </div>
        </div>

        <div className="reader__bar-right">
          <button
            type="button"
            className="reader__icon-btn"
            onClick={onToggleBookmark}
            aria-pressed={bookmarked}
            aria-label={bookmarked ? `Remove bookmark on page ${page}` : `Bookmark page ${page}`}
            title="Bookmark this page (B)"
          >
            <BookmarkIcon size={18} filled={bookmarked} />
          </button>

          {bookmarkPage && !bookmarked ? (
            <button type="button" className="reader__chip" onClick={onJumpToBookmark}>
              Bookmark · p. {bookmarkPage}
            </button>
          ) : null}

          <button
            type="button"
            className="reader__icon-btn"
            onClick={onOpenContents}
            aria-label="Contents and page thumbnails"
            title="Contents and page thumbnails"
          >
            <ListIcon size={18} />
          </button>

          <button
            type="button"
            className="reader__icon-btn reader__icon-btn--zoom"
            onClick={onZoomOut}
            disabled={zoom <= 1}
            aria-label="Zoom out"
            title="Zoom out (−)"
          >
            <ZoomOutIcon size={18} />
          </button>

          <button
            type="button"
            className="reader__icon-btn reader__icon-btn--zoom"
            onClick={onZoomIn}
            disabled={zoom >= 2.5}
            aria-label="Zoom in"
            title="Zoom in (+)"
          >
            <ZoomInIcon size={18} />
          </button>

          {canFullscreen ? (
            <button
              type="button"
              className="reader__icon-btn"
              onClick={onToggleFullscreen}
              aria-label={fullscreen ? 'Leave fullscreen' : 'Read in fullscreen'}
              title="Fullscreen (F)"
            >
              {fullscreen ? <CollapseIcon size={18} /> : <ExpandIcon size={18} />}
            </button>
          ) : null}

          <a
            href={book.pdf}
            download
            className="reader__icon-btn"
            aria-label="Download the original PDF"
            title="Download the PDF"
          >
            <DownloadIcon size={18} />
          </a>
        </div>
      </header>

      <footer className="reader__bar reader__bar--bottom">
        <button
          type="button"
          className="reader__nav"
          onClick={onPrev}
          disabled={!canPrev || busy}
          aria-label="Previous pages"
        >
          <ChevronLeftIcon size={16} />
          <span>Previous</span>
        </button>

        <div className="reader__progress">
          <span className="reader__page-label" aria-live="polite">
            {label}
          </span>
          <span
            className="reader__track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            aria-label="Reading progress"
          >
            <span style={{ width: `${progress}%` }} />
          </span>
        </div>

        <button
          type="button"
          className="reader__nav reader__nav--next"
          onClick={onNext}
          disabled={!canNext || busy}
          aria-label="Next pages"
        >
          <span>Next</span>
          <ChevronRightIcon size={16} />
        </button>
      </footer>
    </>
  );
}
