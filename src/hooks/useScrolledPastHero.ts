import { useEffect, useState } from 'react';

/**
 * Returns true once the element with id="home" has scrolled fully out of view.
 * Used to gate the FloatingContactCTA so it only appears after the hero.
 */
export function useScrolledPastHero(): boolean {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('home');
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // entry.isIntersecting is true while any part of the hero is visible
        setPast(!entry.isIntersecting);
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return past;
}
