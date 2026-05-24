'use client';

import { useState, useEffect } from 'react';

export function useScrollSpy(ids: string[], offset = 80): string {
  const [active, setActive] = useState('');

  useEffect(() => {
    function onScroll() {
      const scrollY = window.scrollY + offset;

      // Collect sections that exist in the DOM with their real positions
      const sections = ids
        .map((id) => ({ id, top: document.getElementById(id)?.offsetTop ?? Infinity }))
        .filter((s) => s.top !== Infinity)
        .sort((a, b) => a.top - b.top); // sort by actual DOM position

      let current = '';
      for (const { id, top } of sections) {
        if (top <= scrollY) {
          current = id;
        }
      }

      setActive(current);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // run once on mount
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids, offset]);

  return active;
}
