import gsap from "gsap";
import { useEffect, useRef } from "react";

function MagButton({ children, className = "", onClick, variant = "solid" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const relX = e.clientX - r.left - r.width / 2;
      const relY = e.clientY - r.top - r.height / 2;
      xTo(relX * 0.3);
      yTo(relY * 0.4);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
    };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);

  if (variant === "solid") {
    return (
      <button
        ref={ref}
        onClick={onClick}
        className={`group clip-btn relative px-7 py-3 font-display font-medium text-sm tracking-wide bg-ink overflow-hidden ${className}`}
      >
        {/* gradient sweep — same palette family as the aperture, so the
            primary action feels like it belongs to the same object */}
        <span
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
          style={{
            backgroundImage:
              "linear-gradient(100deg, #8B5CF6 0%, #3B5BFF 40%, #22D3EE 75%, #FFB86B 100%)",
          }}
        />
        <span className="relative z-10 text-bg group-hover:text-ink transition-colors duration-300">
          {children}
        </span>
      </button>
    );
  }

  return (
    <button
      ref={ref}
      onClick={onClick}
      className={`clip-btn px-7 py-3 font-display font-medium text-sm tracking-wide border border-white/25 text-ink hover:border-amberv hover:text-amberv transition-colors duration-300 ${className}`}
    >
      {children}
    </button>
  );
}

export default MagButton;
