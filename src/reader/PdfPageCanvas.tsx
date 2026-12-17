import { useEffect, useRef, useState } from 'react';
import { loadPageCanvas, type ReaderDocument } from './pdf';

type PdfPageCanvasProps = {
  doc: ReaderDocument;
  pageNumber: number;
  pixelWidth: number;
  label: string;
};

export function PdfPageCanvas({ doc, pageNumber, pixelWidth, label }: PdfPageCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let active = true;
    setStatus('loading');

    loadPageCanvas(doc, pageNumber, pixelWidth)
      .then((source) => {
        if (!active) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        canvas.width = source.width;
        canvas.height = source.height;

        const context = canvas.getContext('2d');
        if (!context) {
          setStatus('error');
          return;
        }

        context.clearRect(0, 0, canvas.width, canvas.height);
        context.drawImage(source, 0, 0);
        setStatus('ready');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
    };
  }, [doc, pageNumber, pixelWidth]);

  return (
    <div className={`pdf-page pdf-page--${status}`} role="img" aria-label={label}>
      <canvas ref={canvasRef} />
      {status === 'loading' ? <span className="pdf-page__veil" aria-hidden="true" /> : null}
      {status === 'error' ? <p className="pdf-page__error">This page could not be displayed.</p> : null}
    </div>
  );
}
