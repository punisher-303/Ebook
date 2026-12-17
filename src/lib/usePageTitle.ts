import { useEffect } from 'react';

const SITE_TITLE = 'Baby Kattackal — Books';

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Baby Kattackal` : SITE_TITLE;
  }, [title]);
}
