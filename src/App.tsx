import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ScrollManager from './components/ScrollManager';
import { SiteLayout } from './components/SiteLayout';
import { AboutPage } from './pages/AboutPage';
import { BookPage } from './pages/BookPage';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ReaderPage = lazy(() =>
  import('./pages/ReaderPage').then((module) => ({ default: module.ReaderPage })),
);

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="books" element={<LibraryPage />} />
          <Route path="books/:slug" element={<BookPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route
          path="read/:slug"
          element={
            <Suspense
              fallback={
                <div className="reader reader--message">
                  <div className="reader__status">
                    <span className="reader__spinner" aria-hidden="true" />
                    <p className="reader__status-title">Opening the book…</p>
                  </div>
                </div>
              }
            >
              <ReaderPage />
            </Suspense>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
