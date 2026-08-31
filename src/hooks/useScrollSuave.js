import { useCallback } from 'react';

// Versao React do modulo scroll-suave.js do curso: em vez de varrer
// [data-menu="suave"] a[href^="#"] com querySelectorAll, devolve o handler
// que cada link do menu pendura no onClick.
export default function useScrollSuave() {
  return useCallback((event) => {
    const href = event.currentTarget.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    event.preventDefault();
    const section = document.querySelector(href);
    if (section) {
      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, []);
}
