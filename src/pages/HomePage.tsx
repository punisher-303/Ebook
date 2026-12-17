import { Link } from 'react-router-dom';
import { BookCard } from '../components/BookCard';
import { BookCover } from '../components/BookCover';
import { DownloadIcon } from '../components/Icons';
import { HeroWash } from '../components/HeroWash';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { author, portrait } from '../data/author';
import { books, collections, forthcoming, quotationSets } from '../data/books';
import { usePageTitle } from '../lib/usePageTitle';

const featured = books.find((book) => book.featured) ?? books[0];
const newest = books.find((book) => book.status === 'new') ?? books[0];
const shelf = ['letters-from-the-interior', 'the-glasshouse', 'a-language-of-rivers', 'the-quiet-hours']
  .map((id) => books.find((book) => book.id === id))
  .filter((book): book is (typeof books)[number] => Boolean(book));

export function HomePage() {
  usePageTitle();

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <HeroWash src="/images/hero-books.jpg" />
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__season">Selected pages · 2003—2025</p>

            <h1 className="display hero__title">Four books, and a place to read them.</h1>

            <p className="lede hero__lede">{author.heroLede}</p>

            <div className="hero__actions">
              <Link to="/books" className="btn btn--solid">
                The books
              </Link>
              <Link to="/about" className="link-arrow">
                About the author
              </Link>
            </div>

            <dl className="hero__facts">
              <div className="hero__fact">
                <dt>Books</dt>
                <dd>Four · 2003–2025</dd>
              </div>
              <div className="hero__fact">
                <dt>Forms</dt>
                <dd>Essays · fiction · poetry</dd>
              </div>
              <div className="hero__fact">
                <dt>Reading</dt>
                <dd>Online, or as a PDF</dd>
              </div>
            </dl>
          </div>

          <figure className="hero__figure">
            <p className="hero__plate">Plate I · The author</p>
            <div className="hero__frame">
              <div className="hero__portrait">
                <img
                  src={portrait.src}
                  alt={portrait.alt}
                  width={880}
                  height={1184}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </div>
            <figcaption className="hero__caption">{portrait.caption}</figcaption>
          </figure>
        </div>
      </section>

      {/* Featured book */}
      <section className="band band--paper featured" aria-labelledby="featured-title">
        <div className="container featured__grid">
          <Reveal className="featured__figure">
            <Link to={`/books/${featured.slug}`} aria-label={`${featured.title} — book details`}>
              <BookCover book={featured} priority />
            </Link>
            <p className="featured__caption">Sample jacket. The published cover will replace it.</p>
          </Reveal>

          <Reveal className="featured__body" delay={70}>
            <p className="eyebrow">The featured book</p>
            <h2 id="featured-title" className="h2 featured__title">
              {featured.title}
            </h2>
            <p className="featured__subtitle">{featured.subtitle}</p>
            <p className="body-copy featured__text">{featured.description[0]}</p>

            <dl className="leader-list">
              <div>
                <dt>Published</dt>
                <dd>{featured.year}</dd>
              </div>
              <div>
                <dt>Form</dt>
                <dd>{featured.category}</dd>
              </div>
              <div>
                <dt>Edition</dt>
                <dd>{featured.pageCount} pages · sample</dd>
              </div>
            </dl>

            <div className="featured__actions">
              <Link to={`/read/${featured.slug}`} className="btn btn--solid">
                Read online
              </Link>
              <a href={featured.pdf} download className="btn btn--outline">
                <DownloadIcon size={15} />
                Download PDF
              </a>
              <Link to={`/books/${featured.slug}`} className="link-arrow link-arrow--bare">
                About this book
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* A note on the books */}
      <section className="band intro" aria-labelledby="intro-title">
        <div className="container intro__grid">
          <div>
            <p className="eyebrow">A note</p>
            <h2 id="intro-title" className="h2 intro__title">
              On the books
            </h2>
          </div>

          <div>
            <div className="intro__body">
              {author.introduction.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
            <p className="intro__signature">
              {author.name}
              <span>Sample introduction · Santa Fe</span>
            </p>
            <div className="intro__link">
              <Link to="/about" className="link-arrow">
                The full biography
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The shelf */}
      <section className="band band--paper shelf" id="books" aria-labelledby="shelf-title">
        <div className="container">
          <SectionHead
            eyebrow="Books in print"
            title="Four books, 2003–2025"
            lede="Essays, a novel and two books of poems and prose. Each can be read online, and each is available as a PDF."
            action={{ label: 'The library', to: '/books' }}
            id="shelf-title"
          />

          <div className="shelf__grid">
            {shelf.map((book, index) => (
              <BookCard key={book.id} book={book} number={index + 1} delay={index * 60} />
            ))}
          </div>
        </div>
      </section>

      {/* New release */}
      <section className="band band--dark release" aria-labelledby="release-title">
        <div className="container release__grid">
          <Reveal className="release__body">
            <p className="release__label">
              Newly published <span aria-hidden="true">·</span> {newest.year}
            </p>
            <h2 id="release-title" className="h2 release__title">
              {newest.title}
            </h2>
            <p className="release__subtitle">{newest.subtitle}</p>
            <p className="release__text">{newest.description[0]}</p>
            <p className="release__meta">
              <span>{newest.category}</span>
              <span>{newest.pageCount} pages · sample edition</span>
            </p>
            <div className="release__actions">
              <Link to={`/read/${newest.slug}`} className="btn btn--cream">
                Read online
              </Link>
              <a href={newest.pdf} download className="btn btn--light">
                <DownloadIcon size={15} />
                Download PDF
              </a>
            </div>
          </Reveal>

          <Reveal className="release__figure" delay={60}>
            <Link to={`/books/${newest.slug}`} aria-label={`${newest.title} — book details`}>
              <BookCover book={newest} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Coming soon */}
      <section className="band upcoming" aria-labelledby="upcoming-title">
        <div className="container">
          <SectionHead
            eyebrow="In progress"
            title="A fifth book"
            lede="New work is underway. Nothing is announced until the manuscript is finished and the author is ready to share it."
            id="upcoming-title"
          />

          <Reveal className="upcoming__grid" delay={50}>
            <div className="cover-placeholder" role="img" aria-label="Placeholder cover for the forthcoming book">
              <span className="cover-placeholder__mark">V</span>
              <p>
                Cover to be
                <br />
                revealed
              </p>
            </div>

            <div className="upcoming__body">
              <p className="eyebrow eyebrow--bare eyebrow--accent">{forthcoming.label}</p>
              <h3 className="h3">{forthcoming.title}</h3>
              <p className="body-copy upcoming__text">{forthcoming.teaser}</p>
              <p className="upcoming__note">
                <span className="tag tag--gold">{forthcoming.detail}</span>
              </p>
              <p className="body-copy body-copy--small upcoming__text">{forthcoming.note}</p>
              <div className="upcoming__actions">
                <a className="btn btn--outline" href={`mailto:${author.email}?subject=Forthcoming%20book`}>
                  Ask about the next book
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Collections */}
      <section className="band band--paper collections" id="collections" aria-labelledby="collections-title">
        <div className="container">
          <SectionHead
            eyebrow="Collections"
            title="The shelves"
            lede="Three shelves, by form and theme. A shelf can hold a single book or several."
            id="collections-title"
          />

          <div className="collections__list">
            {collections.map((collection, index) => (
              <Link
                key={collection.id}
                to={`/books?collection=${collection.id}`}
                className="collection-row"
              >
                <span className="collection-row__index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="collection-row__name">{collection.name}</span>
                  <span className="collection-row__desc">{collection.description}</span>
                </span>
                <span className="collection-row__count">
                  {collection.bookIds.length} {collection.bookIds.length === 1 ? 'book' : 'books'}
                </span>
                <span className="collection-row__arrow" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M4 12h15" strokeLinecap="round" />
                    <path d="m13 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quotations */}
      <section className="band quotes" aria-labelledby="quotes-title">
        <div className="container quotes__layout">
          <div>
            <p className="quotes__label" id="quotes-title">
              From the books
            </p>
            <blockquote className="quotes__big">{quotationSets[0].text}</blockquote>
            <p className="quotes__source">
              {quotationSets[0].source} · {quotationSets[0].context}
            </p>
          </div>

          <div className="quotes__row">
            {quotationSets.slice(1, 4).map((quote) => (
              <figure key={quote.text} className="quotes__item">
                <blockquote>{quote.text}</blockquote>
                <figcaption>
                  {quote.source} · {quote.context}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Author preview */}
      <section className="band preview" aria-labelledby="preview-title">
        <div className="container preview__grid">
          <Reveal className="preview__figure">
            <div className="preview__image">
              <img
                src="/images/desk.jpg"
                alt="Placeholder photograph of a writing desk with manuscript pages, a fountain pen and glasses"
                width={1248}
                height={832}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="preview__caption">From the desk · placeholder photograph</p>
          </Reveal>

          <Reveal className="preview__body" delay={70}>
            <p className="eyebrow">The author</p>
            <h2 id="preview-title" className="h2">
              {author.name}
            </h2>
            <p className="body-copy">{author.shortBio}</p>
            <p className="body-copy">
              The books are collected here to be read online, page by page, or downloaded as PDFs.
              There is no shop and no account to create.
            </p>
            <div className="preview__actions">
              <Link to="/about" className="btn btn--outline">
                The biography
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
