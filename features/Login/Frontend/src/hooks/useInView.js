import { useEffect, useState } from "react";

/**
 * Returns [setRef, inView] where setRef is a callback ref (pass to ref={setRef}).
 * Uses state for the observed element so IntersectionObserver always attaches after mount.
 */
export default function useInView(threshold = 0.12) {
  const [element, setRef] = useState(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      {
        threshold,
        /* Trigger slightly before sections enter the viewport (helps scroll-reveal fire reliably). */
        rootMargin: "0px 0px 25% 0px",
      }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [element, threshold]);

  return [setRef, inView];
}
