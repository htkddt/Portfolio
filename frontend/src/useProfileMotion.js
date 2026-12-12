import { useEffect, useRef, useState } from 'react';

export function useProfileMotion() {
  const root = useRef(null);
  const button = useRef(null);
  const explore = useRef(null);
  const seen = useRef(new WeakSet());
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    function update() {
      if (media.matches) {
        if (document.activeElement === button.current) explore.current?.focus();
        root.current?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
      } else {
        setPaused(false);
      }
      setReduced(media.matches);
    }
    media.addEventListener('change', update);
    update();
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduced || !('IntersectionObserver' in window)) return;
    const animations = [];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        observer.unobserve(element);
        if (seen.current.has(element) || !element.animate) continue;
        seen.current.add(element);
        animations.push(element.animate([
          { opacity: .65, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' },
        ], { duration: 420, easing: 'cubic-bezier(.22,.61,.36,1)' }));
        const marker = element.querySelector('.marker');
        if (marker) animations.push(marker.animate([
          { transform: 'scale(.5)', opacity: .6 },
          { transform: 'scale(1.4)', opacity: 1, offset: .6 },
          { transform: 'scale(1)', opacity: 1 },
        ], { duration: 560, easing: 'ease-out' }));
      }
    }, { threshold: .2 });
    root.current.querySelectorAll('.milestone').forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [reduced]);

  return { root, button, explore, reduced, paused, toggle: () => setPaused((value) => !value) };
}
