import { RefObject, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/** Enter after reaching the inner viewport band; reset only after fully leaving the viewport. */
export const useViewportVisibility = (target: RefObject<HTMLElement>) => {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(Boolean(prefersReducedMotion));

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const element = target.current;
    if (!element) return;
    let enteredViewportBand = false;
    let entryObserver: IntersectionObserver | undefined;
    let exitObserver: IntersectionObserver | undefined;
    const observe = () => {
      entryObserver?.disconnect();
      exitObserver?.disconnect();
      entryObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            enteredViewportBand = true;
            setIsVisible(true);
          }
        },
        { rootMargin: `-${Math.round(window.innerHeight * 0.1)}px 0px -${Math.round(window.innerHeight * 0.1)}px 0px`, threshold: 0 },
      );
      exitObserver = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            enteredViewportBand = false;
            setIsVisible(false);
          } else if (!enteredViewportBand && entry.intersectionRatio > 0) {
            // If a tall section cannot reach the inset band, reveal as soon as it enters.
            const bounds = entry.boundingClientRect;
            if (bounds.height > window.innerHeight) {
              enteredViewportBand = true;
              setIsVisible(true);
            }
          }
        },
        { threshold: 0 },
      );
      entryObserver.observe(element);
      exitObserver.observe(element);
    };

    observe();
    window.addEventListener("resize", observe, { passive: true });
    return () => {
      entryObserver?.disconnect();
      exitObserver?.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, [prefersReducedMotion, target]);

  return prefersReducedMotion ? true : isVisible;
};
