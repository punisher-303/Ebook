import { useEffect, useRef, useState } from 'react';
import { CloseIcon, DownloadIcon } from '../components/Icons';
import type { Book } from '../data/books';
import { PdfPageCanvas } from './PdfPageCanvas';
import type { OutlineEntry, ReaderDocument } from './pdf';

type ContentsDrawerProps = {
  doc: ReaderDocument;
  pageCount: number;
  currentPage: number;
  book: Book;
  outline: OutlineEntry[];
  onSelect: (page: number) => void;
  onClose: () => void;
};

export function ContentsDrawer({
  doc,
  pageCount,
  currentPage,
  book,
  outline,
  onSelect,
  onClose,
}: ContentsDrawerProps) {
  return (
    <div className="drawer" role="dialog" aria-modal="true" aria-label="Contents and thumbnails">
      <button type="button" className="drawer__backdrop" aria-label="Close contents" onClick={onClose} />

      <div className="drawer__panel">
        <div className="drawer__head">
          <div>
            <p className="eyebrow eyebrow--bare">Contents</p>
            <p className="drawer__title">{book.title}</p>
          </div>
          <button
            type="button"
            className="drawer__close"
            onClick={onClose}
            aria-label="Close contents"
            autoFocus
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="drawer__body">
          {outline.length ? (
            <div>
              <p className="meta-label">Chapters</p>
              <ul className="drawer__outline">
                {outline.map((entry) => (
                  <li key={entry.id} style={{ paddingLeft: `${entry.depth * 14}px` }}>
                    <button
                      type="button"
                      className="drawer__entry"
                      onClick={() => onSelect(entry.page)}
                    >
                      <span>{entry.title}</span>
                      <span className="drawer__entry-page">{entry.page}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="drawer__hint">
              This sample PDF has no built-in contents. Use the thumbnails below, the arrow keys, or
              swipe the pages to move through the book.
            </p>
          )}

          <p className="meta-label drawer__thumbs-label">Page thumbnails</p>
          <div className="drawer__thumbs">
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
              <Thumbnail
                key={pageNumber}
                doc={doc}
                pageNumber={pageNumber}
                current={pageNumber === currentPage || pageNumber === currentPage + 1}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>

        <div className="drawer__foot">
          <a href={book.pdf} download className="btn btn--outline btn--small">
            <DownloadIcon size={14} />
            Download PDF
          </a>
          <span className="drawer__note">Sample edition · {pageCount} pages</span>
        </div>
      </div>
    </div>
  );
}

type ThumbnailProps = {
  doc: ReaderDocument;
  pageNumber: number;
  current: boolean;
  onSelect: (page: number) => void;
};

function Thumbnail({ doc, pageNumber, current, onSelect }: ThumbnailProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: '240px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <button
      type="button"
      ref={ref}
      className={`thumb${current ? ' is-current' : ''}`}
      onClick={() => onSelect(pageNumber)}
      aria-label={`Go to page ${pageNumber}`}
      aria-current={current ? 'page' : undefined}
    >
      <span className="thumb__page">
        {visible ? (
          <PdfPageCanvas
            doc={doc}
            pageNumber={pageNumber}
            pixelWidth={180}
            label={`Page ${pageNumber} thumbnail`}
          />
        ) : (
          <span className="thumb__placeholder" aria-hidden="true" />
        )}
      </span>
      <span className="thumb__label">{String(pageNumber).padStart(2, '0')}</span>
    </button>
  );
}
