import { Link } from 'react-router-dom';
import { author } from '../data/author';
import { usePageTitle } from '../lib/usePageTitle';

type NotFoundPageProps = {
  embedded?: boolean;
};

export function NotFoundPage({ embedded = false }: NotFoundPageProps) {
  if (!embedded) {
    // Hooks cannot be called conditionally, so the title hook lives in a small wrapper.
    return <NotFoundContent />;
  }

  return <NotFoundBody />;
}

function NotFoundContent() {
  usePageTitle('Page not found');
  return <NotFoundBody />;
}

function NotFoundBody() {
  return (
    <div className="container notfound">
      <p className="eyebrow eyebrow--bare eyebrow--accent">Page not found</p>
      <h1 className="h1">There is no page at this address.</h1>
      <p>
        The book or page you were looking for is not here. It may have moved, or it may not have been
        published yet.
      </p>
      <div className="actions">
        <Link to="/books" className="btn btn--solid">
          The library
        </Link>
        <Link to="/" className="btn btn--outline">
          Home
        </Link>
      </div>
      <p className="body-copy body-copy--small">
        Or write to <a className="text-link" href={`mailto:${author.email}`}>{author.email}</a>.
      </p>
    </div>
  );
}
