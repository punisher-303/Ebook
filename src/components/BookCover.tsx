import { author } from '../data/author';
import type { Book } from '../data/books';

type BookCoverProps = {
  book: Book;
  priority?: boolean;
  className?: string;
};

export function BookCover({ book, priority = false, className = '' }: BookCoverProps) {
  return (
    <div className={`cover${className ? ` ${className}` : ''}`}>
      <img
        className="cover__art"
        src={book.coverImage}
        alt={`Sample cover for ${book.title}`}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        width={832}
        height={1248}
      />
      <span className="cover__scrim" aria-hidden="true" />
      <span className="cover__spine" aria-hidden="true" />

      <div className="cover__type">
        <span className="cover__kicker">{book.category}</span>
        <span className="cover__edition">Sample</span>
        <div className="cover__lower">
          <span className="cover__title">{book.title}</span>
          <span className="cover__rule" aria-hidden="true" />
          <span className="cover__author">{author.name}</span>
        </div>
      </div>
    </div>
  );
}
