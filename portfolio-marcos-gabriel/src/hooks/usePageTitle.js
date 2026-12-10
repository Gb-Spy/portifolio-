import { useEffect } from 'react';
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Marcos Gabriel` : 'Marcos Gabriel — Portfólio';
  }, [title]);
}
