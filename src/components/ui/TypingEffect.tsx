'use client';

import { useState, useEffect } from 'react';

interface Props {
  text: string;
  speed?: number;
  delay?: number;
}

export function TypingEffect({ text, speed = 80, delay = 600 }: Props) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, ++i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timeout);
  }, [text, speed, delay]);

  return (
    <span>
      {displayed}
      {!done && (
        <span className="inline-block w-0.5 h-[0.9em] ml-0.5 bg-blue-600 dark:bg-blue-400 align-middle animate-pulse" />
      )}
    </span>
  );
}
