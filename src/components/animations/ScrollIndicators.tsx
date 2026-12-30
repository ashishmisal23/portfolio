import { ArrowUp } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const ScrollIndicators = () => {
  const progress = useScrollProgress();
  const visible = progress > 1;

  return (
    <>
      <div aria-hidden="true" className="scroll-progress-track">
        <div className="scroll-progress-fill" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
        aria-label={`Back to top. Page scroll progress ${Math.round(progress)} percent.`}
        title={`Page progress: ${Math.round(progress)}% — Back to top`}
        className={`scroll-progress-button ${visible ? "is-visible" : ""}`}
        tabIndex={visible ? 0 : -1}
      >
        <svg aria-hidden="true" viewBox="0 0 48 48" className="scroll-progress-ring">
          <circle className="scroll-progress-ring-track" cx="24" cy="24" r="21" />
          <circle className="scroll-progress-ring-fill" cx="24" cy="24" r="21" style={{ strokeDashoffset: `${132 - (132 * progress) / 100}` }} />
        </svg>
        <span className="scroll-progress-value">{Math.round(progress)}<small>%</small></span>
        <ArrowUp aria-hidden="true" size={12} className="scroll-progress-arrow" />
      </button>
    </>
  );
};

export default ScrollIndicators;
