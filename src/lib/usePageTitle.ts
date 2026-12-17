import { useEffect } from 'react';

const SITE_TITLE = 'Julian Reyes — Books & essays';

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · Julian Reyes` : SITE_TITLE;
  }, [title]);
}
