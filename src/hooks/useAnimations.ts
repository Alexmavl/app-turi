import { useEffect } from 'react';

/**
 * Custom hook that observes elements with animation classes
 * and triggers them when they enter the viewport.
 */
export function useScrollAnimation() {
  useEffect(() => {
    const animatedElements = document.querySelectorAll(
      '.fade-in, .fade-in-left, .fade-in-right, .scale-in, .stagger-children'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    animatedElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

/**
 * Custom hook for animated number counting.
 */
export function useCountUp(
  ref: React.RefObject<HTMLElement | null>,
  target: number,
  duration: number = 2000,
  suffix: string = ''
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            let start = 0;
            const increment = target / (duration / 16);
            const timer = setInterval(() => {
              start += increment;
              if (start >= target) {
                start = target;
                clearInterval(timer);
              }
              el.textContent = Math.floor(start).toLocaleString() + suffix;
            }, 16);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);


    return () => observer.disconnect();
  }, [ref, target, duration, suffix]);
}
