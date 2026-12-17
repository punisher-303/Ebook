import { Link } from 'react-router-dom';
import type { Book } from '../data/books';
import { BookCover } from './BookCover';
import { DownloadIcon } from './Icons';
import { Reveal } from './Reveal';

type BookCardProps = {
  book: Book;
  priority?: boolean;
  delay?: number;
  number?: number;
};

export function BookCard({ book, priority = false, delay = 0, number }: BookCardProps) {
  return (
    <Reveal className="book-card" delay={delay}>
      {typeof number === 'number' ? (
        <p className="book-card__folio" aria-hidden="true">
          <span>{String(number).padStart(2, '0')}</span>
          {book.year}
        </p>
      ) : null}

      <Link
        to={`/books/${book.slug}`}
        className="book-card__cover"
        aria-label={`${book.title} — view book details`}
      >
        <BookCover book={book} priority={priority} />
      </Link>

      <div className="book-card__body">
        <p className="book-card__kicker">
          {book.category}
          <span aria-hidden="true" />
          {book.year}
        </p>
        <h3 className="book-card__title">
          <Link to={`/books/${book.slug}`}>{book.title}</Link>
        </h3>
        <p className="book-card__desc">{book.shortDescription}</p>
        <div className="book-card__actions">
          <Link to={`/read/${book.slug}`} className="book-card__action">
            Read online
          </Link>
          <a href={book.pdf} download className="book-card__action">
            <DownloadIcon size={13} />
            PDF
          </a>
        </div>
      </div>
    </Reveal>
  );
}
