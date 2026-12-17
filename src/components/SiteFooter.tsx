import { Link } from 'react-router-dom';
import { author } from '../data/author';
import { books } from '../data/books';

export function SiteFooter() {
  return (
    <footer className="site-footer on-dark" id="contact">
      <div className="container">
        <div className="footer__top">
          <div className="footer__ident">
            <p className="footer__wordmark">{author.name}</p>
            <p className="footer__sub">
              {author.role} · {author.location}
            </p>
          </div>
          <p className="footer__line">Four books, kept in one place, free to read.</p>
        </div>

        <div className="footer__grid">
          <div className="footer__col footer__col--about">
            <p>{author.shortBio}</p>
            <p className="footer__placeholder">
              Sample site. The name, books, covers and PDFs are placeholders prepared for review and
              will be replaced with the author’s own material.
            </p>
          </div>

          <div className="footer__col">
            <p className="footer__heading">The books</p>
            <ul className="footer__list">
              {books.map((book) => (
                <li key={book.id}>
                  <Link to={`/books/${book.slug}`}>{book.title}</Link>
                </li>
              ))}
              <li>
                <Link to="/books">The library</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__heading">The author</p>
            <ul className="footer__list">
              <li>
                <Link to="/about">Biography</Link>
              </li>
              <li>
                <Link to="/about#journey">Chronology</Link>
              </li>
              <li>
                <Link to="/about#recognition">Press &amp; recognition</Link>
              </li>
              <li>
                <Link to="/about#contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__heading">Read &amp; follow</p>
            <ul className="footer__list">
              <li>
                <Link to="/read/the-quiet-hours">Begin reading</Link>
              </li>
              <li>
                <span>Social profiles — to be added</span>
              </li>
            </ul>
            <a className="footer__email" href={`mailto:${author.email}`}>
              {author.email}
            </a>
            <div className="footer__social" aria-label="Links">
              <a href="https://www.instagram.com" target="_blank" rel="noreferrer noopener">
                Instagram
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer noopener">
                X
              </a>
              <a href={`mailto:${author.email}`}>Email</a>
            </div>
          </div>
        </div>

        <div className="footer__colophon">
          <p>
            <span>Colophon</span> Set in Fraunces and Inter, and made to be read rather than
            browsed.
          </p>
          <p>Sample edition · prepared for review, 2026</p>
        </div>

        <div className="footer__bottom">
          <span>© 2026 {author.name}</span>
          <span>Sample titles, covers and PDFs</span>
        </div>
      </div>
    </footer>
  );
}
