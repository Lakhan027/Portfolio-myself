'use client';

import { useState, useEffect } from 'react';

export function useScrollSpy(ids: string[], offset = 120): string {
  const [active, setActive] = useState('');

  useEffect(() => {
    function onScroll() {
      const scrollY = window.scrollY;
      let current = '';

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop - offset <= scrollY) {
          current = id;
        }
      }

      setActive(current);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids, offset]);

  return active;
}
