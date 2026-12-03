import { useEffect, useRef, type ReactNode } from 'react';

export default function SectionStack({ children }: { children: ReactNode }) {
  const home = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!home.current || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!target.matches(':focus-within')) target.classList.add('section-arrived');
      }
    }, { threshold: 0.08 });

    for (const content of home.current.querySelectorAll(':scope > section:not(.home-hero) > .shell, [data-section-reveal]')) {
      if (content.getBoundingClientRect().top >= window.innerHeight) observer.observe(content);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stack = home.current;
    const header = document.querySelector('.site-header');
    if (!stack || !header || !('ResizeObserver' in window)) return;

    const sheets = stack.querySelectorAll(':scope > section:not(:last-child)');
    const measure = new ResizeObserver((entries) => {
      for (const { target, borderBoxSize } of entries) {
        const height = borderBoxSize?.[0]?.blockSize ?? target.getBoundingClientRect().height;
        if (target === header) {
          stack.style.setProperty('--sheet-header-height', `${height}px`);
        } else if (target instanceof HTMLElement) {
          target.style.setProperty('--sheet-height', `${height}px`);
        }
      }
    });

    measure.observe(header, { box: 'border-box' });
    sheets.forEach((sheet) => measure.observe(sheet, { box: 'border-box' }));
    return () => measure.disconnect();
  }, []);

  return <div className="home-sheets" ref={home}>{children}</div>;
}
