import { useEffect, useState } from "react";
import { navLinks } from "@/data/portfolioData";

export const useActiveSection = () => {
  const [activeSection, setActiveSection] = useState(() =>
    typeof window !== "undefined" && window.location.hash
      ? window.location.hash.slice(1)
      : "home",
  );

  useEffect(() => {
    const targets = navLinks
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((target): target is HTMLElement => Boolean(target));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top - 90) - Math.abs(b.boundingClientRect.top - 90));
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-88px 0px -62% 0px", threshold: [0, 0.12, 0.35] },
    );

    targets.forEach((target) => observer.observe(target));
    const updateFromHash = () => {
      const id = window.location.hash.slice(1);
      if (id && targets.some((target) => target.id === id)) setActiveSection(id);
    };
    window.addEventListener("hashchange", updateFromHash);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", updateFromHash);
    };
  }, []);

  return activeSection;
};
