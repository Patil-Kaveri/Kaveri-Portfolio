import { useEffect, useRef } from 'react';

export function useScrollAnimation() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    // Observe the element itself and all children with section-reveal class
    const revealElements = element.querySelectorAll('.section-reveal');
    revealElements.forEach((el) => observer.observe(el));

    // Also observe the element itself if it has section-reveal
    if (element.classList.contains('section-reveal')) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  return ref;
}
