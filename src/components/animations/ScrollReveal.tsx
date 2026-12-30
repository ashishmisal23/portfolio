import { motion, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { useViewportVisibility } from "@/hooks/useViewportVisibility";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  scale?: boolean;
};

export const ScrollReveal = ({
  children,
  className,
  delay = 0,
  duration = 0.68,
  distance = 68,
  scale = true,
}: ScrollRevealProps) => {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isVisible = useViewportVisibility(wrapperRef);

  return (
    <div ref={wrapperRef} className={className}>
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: distance, scale: scale ? 0.98 : 1 }}
        animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: distance, scale: scale ? 0.98 : 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration, delay: isVisible ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export const StaggerItem = ({ children, className, delay = 0 }: ScrollRevealProps) => {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isVisible = useViewportVisibility(wrapperRef);
  return (
    <div ref={wrapperRef} className={className}>
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, delay: isVisible ? delay : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
};
