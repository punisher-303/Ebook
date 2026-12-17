import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { PdfPageCanvas } from './PdfPageCanvas';
import { prefetchPages, type ReaderDocument } from './pdf';

const FLIP_DURATION = 780;
const COMPLETION_THRESHOLD = 54;

export type FlipReaderHandle = {
  next: () => void;
  prev: () => void;
  jumpTo: (page: number) => void;
};

type FlipState = {
  direction: 1 | -1;
  angle: number;
  animated: boolean;
};

type DragState = {
  startX: number;
  startY: number;
  mode: 'pending' | 'forward' | 'backward';
  side: 'left' | 'right';
  width: number;
};

type FlipReaderProps = {
  doc: ReaderDocument;
  pageCount: number;
  page: number;
  pageAspect: number;
  twoUp: boolean;
  zoom: number;
  onPageChange: (page: number) => void;
  onBusyChange: (busy: boolean) => void;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const snapToSpread = (page: number, pageCount: number) => {
  const safe = clamp(page, 1, pageCount);
  const spread = Math.floor((safe - 1) / 2);
  return Math.min(pageCount, spread * 2 + 1);
};

export const FlipReader = forwardRef<FlipReaderHandle, FlipReaderProps>(function FlipReader(
  { doc, pageCount, page, pageAspect, twoUp, zoom, onPageChange, onBusyChange },
  ref,
) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState({ width: 0, height: 0 });
  const [flip, setFlip] = useState<FlipState | null>(null);

  const flipRef = useRef<FlipState | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const busyRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const angleRef = useRef(0);
  const pageRef = useRef(page);
  const layoutRef = useRef({ twoUp, pageCount });
  const durationRef = useRef(FLIP_DURATION);
  const changeRef = useRef(onPageChange);
  const busyChangeRef = useRef(onBusyChange);

  pageRef.current = page;
  layoutRef.current = { twoUp, pageCount };
  changeRef.current = onPageChange;
  busyChangeRef.current = onBusyChange;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    durationRef.current = media.matches ? 140 : FLIP_DURATION;
  }, []);

  useEffect(() => {
    const node = stageRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect;
      if (rect) setStage({ width: rect.width, height: rect.height });
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const setBusy = (value: boolean) => {
    if (busyRef.current === value) return;
    busyRef.current = value;
    busyChangeRef.current(value);
  };

  const commit = (direction: 1 | -1) => {
    const isTwoUp = layoutRef.current.twoUp;
    clearTimer();
    flipRef.current = null;
    setFlip(null);
    busyRef.current = false;
    busyChangeRef.current(false);
    changeRef.current(isTwoUp ? pageRef.current + direction * 2 : pageRef.current + direction);
  };

  const animateTo = (direction: 1 | -1, angle: number, done: () => void) => {
    const duration = durationRef.current;
    const next: FlipState = { direction, angle, animated: true };
    flipRef.current = next;
    setFlip(next);
    clearTimer();
    timerRef.current = window.setTimeout(done, duration + 90);
  };

  const beginFlip = (direction: 1 | -1) => {
    if (busyRef.current) return;

    const { twoUp: isTwoUp, pageCount: total } = layoutRef.current;
    const current = pageRef.current;
    const canGo =
      direction === 1 ? (isTwoUp ? current + 1 < total : current < total) : current > 1;

    if (!canGo) return;

    setBusy(true);
    const initial: FlipState = { direction, angle: 0, animated: false };
    flipRef.current = initial;
    setFlip(initial);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const active = flipRef.current;
        if (!active || active.direction !== direction || active.animated) return;
        animateTo(direction, direction === 1 ? -180 : 180, () => commit(direction));
      });
    });
  };

  useImperativeHandle(ref, () => ({
    next: () => beginFlip(1),
    prev: () => beginFlip(-1),
    jumpTo: (target: number) => {
      if (busyRef.current) return;
      const { twoUp: isTwoUp, pageCount: total } = layoutRef.current;
      const destination = isTwoUp ? snapToSpread(target, total) : clamp(target, 1, total);
      if (destination === pageRef.current) return;
      changeRef.current(destination);
    },
  }));

  // Sizing
  const aspect = pageAspect > 0 ? pageAspect : 2 / 3;
  const bookAspect = twoUp ? aspect * 2 : aspect;
  const availableWidth = Math.max(0, stage.width - (twoUp ? 56 : 28));
  const availableHeight = Math.max(0, stage.height - 28);
  const bookHeight = Math.max(0, Math.min(availableHeight, availableWidth / bookAspect));
  const bookWidth = bookHeight * bookAspect;
  const halfWidth = twoUp ? bookWidth / 2 : bookWidth;
  const pixelRatio =
    typeof window === 'undefined' ? 1 : Math.min(2, Math.max(1, window.devicePixelRatio || 1));

  // Page map
  const spread = Math.floor((page - 1) / 2);
  const leftPage = twoUp ? spread * 2 + 1 : page;
  const rightPage = twoUp ? leftPage + 1 : page;

  const baseLeft = twoUp
    ? flip?.direction === -1
      ? leftPage - 2
      : leftPage
    : page;

  const baseRight = twoUp
    ? flip?.direction === 1
      ? rightPage + 2
      : rightPage
    : flip
      ? flip.direction === 1
        ? page + 1
        : page - 1
      : page;

  const leafFront = twoUp ? (flip?.direction === -1 ? leftPage : rightPage) : page;
  const leafBack = twoUp
    ? flip?.direction === 1
      ? rightPage + 1
      : leftPage - 1
    : flip?.direction === 1
      ? page + 1
      : page - 1;

  const progress = flip ? Math.abs(flip.angle) / 180 : 0;
  const sine = Math.sin(Math.PI * Math.min(1, progress));

  useEffect(() => {
    if (!stage.width || !doc) return;
    const pixelWidth = halfWidth * zoom * pixelRatio;
    const nearby = twoUp
      ? [leftPage, rightPage, leftPage - 2, rightPage - 2, leftPage + 2, rightPage + 2]
      : [page - 1, page + 1, page + 2];
    prefetchPages(doc, nearby, pixelWidth);
  }, [doc, stage.width, halfWidth, zoom, pixelRatio, twoUp, leftPage, rightPage, page]);

  // Pointer gestures
  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (busyRef.current || zoom > 1.01 || event.button !== 0) return;

    const target = event.target as HTMLElement;
    if (target.closest('button, a, input, select, textarea')) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const side = event.clientX - rect.left >= rect.width / 2 ? 'right' : 'left';

    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      mode: 'pending',
      side,
      width: halfWidth,
    };
    angleRef.current = 0;

    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // pointer capture is best-effort
    }
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || busyRef.current && drag.mode === 'pending') return;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;

    if (drag.mode === 'pending') {
      if (Math.abs(dx) < 10) return;
      if (Math.abs(dy) > Math.abs(dx) * 1.25) return;

      const isTwoUp = layoutRef.current.twoUp;
      const wantsForward = isTwoUp ? drag.side === 'right' && dx < 0 : dx < 0;
      const wantsBackward = isTwoUp ? drag.side === 'left' && dx > 0 : dx > 0;

      if (wantsForward) drag.mode = 'forward';
      else if (wantsBackward) drag.mode = 'backward';
      else return;

      setBusy(true);
    }

    const mode = drag.mode;

    const raw = (dx / Math.max(1, drag.width)) * 180;
    const angle = mode === 'forward' ? clamp(raw, -180, 0) : clamp(raw, 0, 180);

    angleRef.current = angle;
    const next: FlipState = {
      direction: mode === 'forward' ? 1 : -1,
      angle,
      animated: false,
    };
    flipRef.current = next;
    setFlip(next);
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    dragRef.current = null;

    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // ignore
    }

    if (drag.mode === 'pending') {
      const moved = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY);
      if (moved > 10) return;

      if (layoutRef.current.twoUp) {
        if (drag.side === 'right') beginFlip(1);
        else beginFlip(-1);
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      const relative = (event.clientX - rect.left) / Math.max(1, rect.width);
      if (relative <= 0.3) beginFlip(-1);
      else beginFlip(1);
      return;
    }

    const direction: 1 | -1 = drag.mode === 'forward' ? 1 : -1;

    if (Math.abs(angleRef.current) >= COMPLETION_THRESHOLD) {
      animateTo(direction, direction === 1 ? -180 : 180, () => commit(direction));
      return;
    }

    setBusy(false);
    animateTo(direction, 0, () => {
      clearTimer();
      flipRef.current = null;
      setFlip(null);
      busyRef.current = false;
      busyChangeRef.current(false);
    });
  };

  const onPointerCancel = () => {
    const drag = dragRef.current;
    dragRef.current = null;

    if (drag && drag.mode !== 'pending' && flipRef.current) {
      const direction = flipRef.current.direction;
      setBusy(false);
      animateTo(direction, 0, () => {
        flipRef.current = null;
        setFlip(null);
        busyRef.current = false;
        busyChangeRef.current(false);
      });
    } else {
      setBusy(false);
    }
  };

  // Render
  return (
    <div className="book-stage" ref={stageRef}>
      {bookWidth > 24 ? (
        <div
          className={`book${twoUp ? ' book--two' : ' book--single'}${zoom > 1.01 ? ' book--zoomed' : ''}`}
          style={{ width: bookWidth, height: bookHeight }}
          role="group"
          aria-label="Open book"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
        >
          <div className="book__shadow" aria-hidden="true" />

          <div
            className={`book__spread${twoUp ? ' book__spread--two' : ''}`}
            style={{ gridTemplateColumns: twoUp ? '1fr 1fr' : '1fr' }}
          >
            {twoUp ? (
              <>
                <BookSheet
                  doc={doc}
                  pageNumber={baseLeft}
                  pageCount={pageCount}
                  side="verso"
                  pageWidth={halfWidth}
                  pageHeight={bookHeight}
                  zoom={zoom}
                  pixelRatio={pixelRatio}
                />
                <BookSheet
                  doc={doc}
                  pageNumber={baseRight}
                  pageCount={pageCount}
                  side="recto"
                  pageWidth={halfWidth}
                  pageHeight={bookHeight}
                  zoom={zoom}
                  pixelRatio={pixelRatio}
                />
              </>
            ) : (
              <BookSheet
                doc={doc}
                pageNumber={baseRight}
                pageCount={pageCount}
                side="single"
                pageWidth={halfWidth}
                pageHeight={bookHeight}
                zoom={zoom}
                pixelRatio={pixelRatio}
              />
            )}
          </div>

          {flip ? (
            <div
              className={`leaf leaf--${flip.direction === 1 ? 'forward' : 'backward'}`}
              style={{
                transform: `rotateY(${flip.angle}deg)`,
                transition: flip.animated
                  ? `transform ${durationRef.current}ms cubic-bezier(0.2, 0.72, 0.16, 1)`
                  : 'none',
              }}
            >
              <div className="leaf__face leaf__face--front">
                <BookSheet
                  doc={doc}
                  pageNumber={leafFront}
                  pageCount={pageCount}
                  side={flip.direction === 1 ? 'recto' : 'verso'}
                  pageWidth={halfWidth}
                  pageHeight={bookHeight}
                  zoom={zoom}
                  pixelRatio={pixelRatio}
                />
                <span
                  className="leaf__shade leaf__shade--front"
                  style={{ opacity: 0.08 + progress * 0.34 }}
                  aria-hidden="true"
                />
                <span className="leaf__highlight" style={{ opacity: sine * 0.5 }} aria-hidden="true" />
              </div>

              <div className="leaf__face leaf__face--back">
                <BookSheet
                  doc={doc}
                  pageNumber={leafBack}
                  pageCount={pageCount}
                  side={flip.direction === 1 ? 'verso' : 'recto'}
                  pageWidth={halfWidth}
                  pageHeight={bookHeight}
                  zoom={zoom}
                  pixelRatio={pixelRatio}
                />
                <span
                  className="leaf__shade leaf__shade--back"
                  style={{ opacity: 0.16 + (1 - progress) * 0.28 }}
                  aria-hidden="true"
                />
              </div>
            </div>
          ) : null}

          {flip ? (
            <div
              className={`book__dim book__dim--${flip.direction === 1 ? 'right' : 'left'}`}
              style={{ opacity: 0.22 + sine * 0.2 }}
              aria-hidden="true"
            />
          ) : null}

          <div className="book__spine" aria-hidden="true" />
        </div>
      ) : null}
    </div>
  );
});

type BookSheetProps = {
  doc: ReaderDocument;
  pageNumber: number;
  pageCount: number;
  side: 'verso' | 'recto' | 'single';
  pageWidth: number;
  pageHeight: number;
  zoom: number;
  pixelRatio: number;
};

function BookSheet({
  doc,
  pageNumber,
  pageCount,
  side,
  pageWidth,
  pageHeight,
  zoom,
  pixelRatio,
}: BookSheetProps) {
  const valid = pageNumber >= 1 && pageNumber <= pageCount;

  return (
    <div className={`sheet sheet--${side}`}>
      <div className="sheet__viewport">
        {valid ? (
          <div
            className="sheet__content"
            style={{ width: pageWidth * zoom, height: pageHeight * zoom }}
          >
            <PdfPageCanvas
              doc={doc}
              pageNumber={pageNumber}
              pixelWidth={pageWidth * zoom * pixelRatio}
              label={`Page ${pageNumber} of ${pageCount}`}
            />
          </div>
        ) : (
          <div className="sheet__blank" aria-hidden="true" />
        )}
      </div>
      <span className="sheet__gutter" aria-hidden="true" />
    </div>
  );
}
