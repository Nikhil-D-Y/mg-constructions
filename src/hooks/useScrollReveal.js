import { useEffect } from 'react';

/**
 * Attaches an IntersectionObserver to all elements with `.reveal`,
 * `.reveal-left`, or `.reveal-right` inside the page and adds
 * `.revealed` when they enter the viewport.
 */
export default function useScrollReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
