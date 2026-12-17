import { Link } from 'react-router-dom';
import { BookCover } from '../components/BookCover';
import { HeroWash } from '../components/HeroWash';
import { ArrowUpRightIcon, MailIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { SectionHead } from '../components/SectionHead';
import { author, portrait } from '../data/author';
import { books } from '../data/books';
import { usePageTitle } from '../lib/usePageTitle';

export function AboutPage() {
  usePageTitle('About the author');

  return (
    <>
      <section className="about-hero">
        <HeroWash src="/images/desk.jpg" />
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">The author</span>
          </nav>

          <div className="about-hero__grid">
            <figure className="about-hero__figure">
              <div className="about-hero__portrait">
                <img
                  src={portrait.src}
                  alt={portrait.alt}
                  width={880}
                  height={1184}
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <figcaption className="about-hero__caption">{portrait.caption}</figcaption>
            </figure>

            <div className="about-hero__body">
              <div className="hero__eyebrow">
                <p className="eyebrow eyebrow--accent">The author</p>
                <span className="tag tag--gold">Sample biography</span>
              </div>
              <h1 className="h1 about-hero__name">{author.name}</h1>
              <p className="about-hero__standfirst">{author.standfirst}</p>

              <dl className="about-hero__facts">
                <div className="about-hero__fact">
                  <dt>Born</dt>
                  <dd>{author.born}</dd>
                </div>
                <div className="about-hero__fact">
                  <dt>Lives</dt>
                  <dd>{author.location} (sample)</dd>
                </div>
                <div className="about-hero__fact">
                  <dt>Languages</dt>
                  <dd>{author.languages}</dd>
                </div>
              </dl>

              <div className="actions" style={{ marginTop: '1.9rem' }}>
                <Link to="/books" className="btn btn--solid">
                  The books
                </Link>
                <a href={`mailto:${author.email}`} className="btn btn--outline">
                  Write to the author
                </a>
              </div>
            </div>
          </div>

          <p className="about-note">
            <strong>Sample copy</strong>
            The biography, chronology and press details on this page are placeholders written to show
            the layout. They will be replaced with the author’s own account, dates and photographs
            before the site is published.
          </p>
        </div>
      </section>

      <section className="band" aria-labelledby="biography-title">
        <div className="container">
          <div className="about-copy__head">
            <div>
              <p className="eyebrow">Biography</p>
              <h2 id="biography-title" className="h2">
                The writing life
              </h2>
            </div>
            <p className="body-copy body-copy--small" style={{ maxWidth: '32ch' }}>
              A short account, with dates and places still to be confirmed by the author.
            </p>
          </div>

          <div className="about-copy__body">
            {author.biography.map((paragraph, index) => (
              <p key={paragraph.slice(0, 26)} className={index === 0 ? 'drop-cap' : undefined}>
                {paragraph}
              </p>
            ))}
          </div>

          <figure className="about-quote">
            <blockquote>“{author.note}”</blockquote>
            <figcaption>Note on this sample site</figcaption>
          </figure>
        </div>
      </section>

      <section className="band band--paper" id="journey" aria-labelledby="journey-title">
        <div className="container">
          <SectionHead
            eyebrow="Chronology"
            title="A life in dates"
            lede="The dates below are sample copy. The author’s own chronology will replace them, and no date has been invented for the forthcoming book."
            id="journey-title"
          />

          <div className="timeline">
            {author.timeline.map((entry) => (
              <Reveal key={entry.year} className="timeline__row">
                <span className="timeline__year">{entry.year}</span>
                <span className="timeline__title">{entry.title}</span>
                <span className="timeline__text">{entry.text}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--dark" id="philosophy" aria-labelledby="reading-title">
        <div className="container philosophy__grid">
          <div>
            <p className="eyebrow eyebrow--gold">On reading here</p>
            <h2 id="reading-title" className="h3" style={{ marginTop: '0.9rem', color: 'var(--paper)' }}>
              How the books are read
            </h2>
          </div>
          <div>
            <p className="philosophy__text">{author.philosophy}</p>
            <p className="philosophy__note">
              Your place and bookmarks are kept in your own browser, not on a server. Nothing is
              tracked and nothing is sold.
            </p>
          </div>
        </div>
      </section>

      <section className="band" id="recognition" aria-labelledby="recognition-title">
        <div className="container">
          <SectionHead
            eyebrow="Press"
            title="Recognition &amp; interviews"
            lede="This section is reserved. Awards, fellowships and selected interviews will be listed only once the author has confirmed them."
            id="recognition-title"
          />

          <div className="recognition">
            {author.recognition.map((item) => (
              <div key={item.label} className="recognition__row">
                <span className="recognition__label">{item.label}</span>
                <span className="recognition__detail">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--paper" aria-labelledby="works-title">
        <div className="container">
          <SectionHead
            eyebrow="Publications"
            title="The books"
            lede="Four titles, published between 2003 and 2025. Every record on this site is a sample prepared for review."
            action={{ label: 'The library', to: '/books' }}
            id="works-title"
          />

          <div className="works">
            {books.map((book) => (
              <Link key={book.id} to={`/books/${book.slug}`} className="works__row">
                <span className="works__cover">
                  <BookCover book={book} />
                </span>
                <span>
                  <span className="works__title">{book.title}</span>
                  <span className="works__meta">
                    {book.category} · {book.year} · {book.subtitle}
                  </span>
                </span>
                <span className="link-arrow">
                  View book
                  <ArrowUpRightIcon size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="contact" aria-labelledby="contact-title">
        <div className="container contact">
          <SectionHead
            eyebrow="Contact"
            title="Write to the author"
            lede="For rights, readings, interviews and correspondence, use the address below. The address is a placeholder for this prototype."
            id="contact-title"
          />

          <div className="contact__grid" style={{ marginTop: '2.25rem' }}>
            <Reveal className="contact__card">
              <p className="eyebrow eyebrow--bare">General correspondence</p>
              <h3 className="h3">Letters are welcome</h3>
              <p>
                The author reads every letter, though replies can take some time. This address is a
                placeholder and will be confirmed before publication.
              </p>
              <a className="contact__email" href={`mailto:${author.email}`}>
                {author.email}
              </a>
              <div className="actions" style={{ marginTop: '1.4rem' }}>
                <a className="btn btn--outline btn--small" href={`mailto:${author.email}`}>
                  <MailIcon size={15} />
                  Send an email
                </a>
              </div>
            </Reveal>

            <Reveal className="contact__card" delay={70}>
              <p className="eyebrow eyebrow--bare">Representation &amp; rights</p>
              <h3 className="h3">Agent details to follow</h3>
              <p>
                Literary representation, translation rights and press enquiries will be listed here
                once the author has confirmed them. No agency has been invented for this prototype.
              </p>
              <p className="placeholder-note" style={{ marginTop: '1.4rem' }}>
                <span className="tag">To be confirmed</span>
                Placeholder content
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
