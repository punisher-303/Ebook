import { Link, useParams } from 'react-router-dom';
import { BookCard } from '../components/BookCard';
import { BookCover } from '../components/BookCover';
import { HeroWash } from '../components/HeroWash';
import { DownloadIcon } from '../components/Icons';
import { author } from '../data/author';
import { getBook, relatedBooks } from '../data/books';
import { usePageTitle } from '../lib/usePageTitle';
import { NotFoundPage } from './NotFoundPage';

export function BookPage() {
  const { slug } = useParams<{ slug: string }>();
  const book = slug ? getBook(slug) : undefined;

  usePageTitle(book ? book.title : 'Book not found');

  if (!book) {
    return <NotFoundPage embedded />;
  }

  const related = relatedBooks(book);

  return (
    <>
      <section className="book-hero">
        <HeroWash src={book.coverImage} />
        <div className="container book-page">
          <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/books">The library</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{book.title}</span>
        </nav>

        <div className="book-page__grid">
          <div className="book-object">
            <div className="book-object__frame">
              <BookCover book={book} priority />
              <span className="book-object__edges" aria-hidden="true" />
            </div>
            <p className="book-object__caption">
              Sample jacket and sample PDF. The published cover and the complete text will replace
              them.
            </p>
          </div>

          <div>
            <div className="book-page__kicker">
              <p className="eyebrow eyebrow--accent">{book.category}</p>
              <span className="tag">{book.year}</span>
              {book.status === 'new' ? <span className="tag tag--gold">New release</span> : null}
            </div>

            <h1 className="h1 book-page__title">{book.title}</h1>
            <p className="book-page__subtitle">{book.subtitle}</p>

            <div className="book-page__actions">
              <Link to={`/read/${book.slug}`} className="btn btn--solid">
                Read online
              </Link>
              <a href={book.pdf} download className="btn btn--outline">
                <DownloadIcon size={15} />
                Download PDF
              </a>
            </div>

            <div className="book-page__description">
              {book.description.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            <dl className="book-facts">
              {book.details.map((detail) => (
                <div key={detail.label} className="book-facts__row">
                  <dt className="book-facts__label">{detail.label}</dt>
                  <dd className="book-facts__value">{detail.value}</dd>
                </div>
              ))}
            </dl>

            <div className="book-notice">
              <strong>Note on this edition</strong>
              This is a sample edition prepared for review. The title, jacket copy, publication
              details, cover and PDF are placeholders, and will be replaced with the author’s
              published book.
            </div>

            <div className="actions" style={{ marginTop: '1.5rem' }}>
              <a
                className="link-arrow link-arrow--bare"
                href={`mailto:${author.email}?subject=${encodeURIComponent(book.title)}`}
              >
                Ask the author about this book
              </a>
            </div>
          </div>
          </div>
        </div>
      </section>

      <section className="container related" style={{ paddingBottom: 'clamp(3.5rem, 7vw, 6rem)' }}>
        <div className="related__head">
          <div>
            <p className="eyebrow">Continue reading</p>
            <h2 className="h2" style={{ marginTop: '0.7rem' }}>
              Other books
            </h2>
          </div>
          <Link to="/books" className="link-arrow">
            The library
          </Link>
        </div>

        <div className="related__grid">
          {related.map((item, index) => (
            <BookCard key={item.id} book={item} delay={index * 60} />
          ))}
        </div>
      </section>
    </>
  );
}
