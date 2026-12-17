import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookCard } from '../components/BookCard';
import { HeroWash } from '../components/HeroWash';
import { CloseIcon, SearchIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { author } from '../data/author';
import { books, collections, forthcoming } from '../data/books';
import { usePageTitle } from '../lib/usePageTitle';

type SortOrder = 'recent' | 'oldest' | 'title';

const sortOptions: { id: SortOrder; label: string }[] = [
  { id: 'recent', label: 'Most recent' },
  { id: 'oldest', label: 'Earliest' },
  { id: 'title', label: 'Title A–Z' },
];

export function LibraryPage() {
  usePageTitle('The Library');

  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get('q') ?? '');
  const [collection, setCollection] = useState(params.get('collection') ?? 'all');
  const [sort, setSort] = useState<SortOrder>('recent');

  const updateParams = (nextSearch: string, nextCollection: string) => {
    const next = new URLSearchParams();
    if (nextSearch.trim()) next.set('q', nextSearch.trim());
    if (nextCollection !== 'all') next.set('collection', nextCollection);
    setParams(next, { replace: true });
  };

  const onSearch = (value: string) => {
    setSearch(value);
    updateParams(value, collection);
  };

  const onCollection = (value: string) => {
    setCollection(value);
    updateParams(search, value);
  };

  const selected = collections.find((item) => item.id === collection);

  const results = useMemo(() => {
    const term = search.trim().toLowerCase();
    const filtered = books.filter((book) => {
      if (selected && book.collection !== selected.name) return false;
      if (!term) return true;
      const haystack = [book.title, book.subtitle, book.category, book.collection, book.year, book.shortDescription, ...book.description]
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });

    return filtered.sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title);
      const aYear = Number(a.year) || 0;
      const bYear = Number(b.year) || 0;
      return sort === 'oldest' ? aYear - bYear : bYear - aYear;
    });
  }, [search, selected, sort]);

  return (
    <>
      <section className="library-head">
        <HeroWash src="/images/study.webp" />
        <div className="container">
          <div className="library-head__top">
            <div>
              <p className="eyebrow eyebrow--accent">Books · 2003–2025</p>
              <h1 className="h1 library-head__title">The library</h1>
            </div>
            <p className="lede library-head__lede">
              Four books, published over three decades. Read them here, or take the PDFs with you.
            </p>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="library-tools">
          <div className="filters" role="group" aria-label="Filter by collection">
            <button
              type="button"
              className={`filter${collection === 'all' ? ' is-active' : ''}`}
              onClick={() => onCollection('all')}
              aria-pressed={collection === 'all'}
            >
              All books
            </button>
            {collections.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`filter${collection === item.id ? ' is-active' : ''}`}
                onClick={() => onCollection(item.id)}
                aria-pressed={collection === item.id}
              >
                {item.name}
              </button>
            ))}
          </div>

          <label className="search">
            <SearchIcon size={16} />
            <span className="sr-only">Search the library</span>
            <input
              type="search"
              value={search}
              onChange={(event) => onSearch(event.target.value)}
              placeholder="Search by title, subject or year"
              autoComplete="off"
            />
            {search ? (
              <button
                type="button"
                className="search__clear"
                aria-label="Clear search"
                onClick={() => onSearch('')}
              >
                <CloseIcon size={14} />
              </button>
            ) : null}
          </label>
        </div>

        <div className="library-tools">
          <p className="library-count" aria-live="polite">
            {results.length} {results.length === 1 ? 'book' : 'books'}
            {selected ? ` in ${selected.name}` : ''}
            {search.trim() ? ` matching “${search.trim()}”` : ''}
          </p>

          <div className="library-sort">
            <label htmlFor="sort">Sort</label>
            <select
              id="sort"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOrder)}
            >
              {sortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {results.length ? (
          <div className="library-grid">
            {results.map((book, index) => (
              <BookCard
                key={book.id}
                book={book}
                number={index + 1}
                delay={index * 50}
                priority={index < 2}
              />
            ))}
          </div>
        ) : (
          <div className="library-empty">
            <p className="eyebrow eyebrow--bare">Nothing on this shelf</p>
            <p>
              No book matches that search. Try another word, or clear the filters to see the whole
              library.
            </p>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => {
                setSearch('');
                setCollection('all');
                updateParams('', 'all');
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        <Reveal className="forthcoming-card">
          <div className="cover-placeholder" role="img" aria-label="Placeholder cover for the forthcoming book">
            <span className="cover-placeholder__mark">V</span>
            <p>
              Cover to be
              <br />
              revealed
            </p>
          </div>
          <div>
            <div className="book-page__kicker">
              <span className="tag tag--gold">{forthcoming.label}</span>
            </div>
            <h2 className="h2" style={{ marginTop: '0.9rem' }}>
              {forthcoming.title}
            </h2>
            <p className="body-copy" style={{ marginTop: '1rem', maxWidth: '54ch' }}>
              {forthcoming.teaser}
            </p>
            <p className="placeholder-note" style={{ marginTop: '1.2rem' }}>
              <span className="tag">{forthcoming.detail}</span>
              {forthcoming.note}
            </p>
            <div className="actions" style={{ marginTop: '1.5rem' }}>
              <a className="btn btn--outline" href={`mailto:${author.email}?subject=Forthcoming%20book`}>
                Ask about the next book
              </a>
              <Link className="link-arrow link-arrow--bare" to="/books">
                Back to the library
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </>
  );
}
