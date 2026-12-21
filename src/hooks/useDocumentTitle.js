import { useEffect } from 'react';

const SITE_NAME = 'Hemant Panwar';
const DEFAULT_TITLE = 'Hemant Panwar — Full-Stack & AI Developer';

export function useDocumentTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${SITE_NAME}` : DEFAULT_TITLE;
  }, [pageTitle]);
}
