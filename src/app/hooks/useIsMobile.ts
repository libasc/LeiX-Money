import { useState, useEffect } from 'react';

// Returns true for mobile and tablet (< 1024px = below Tailwind's lg breakpoint)
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    const mq = window.matchMedia('(max-width: 1023px)');
    mq.addEventListener('change', check);
    return () => mq.removeEventListener('change', check);
  }, []);

  return isMobile;
}
