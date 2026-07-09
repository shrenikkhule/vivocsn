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
  const base =
    variant === "solid"
      ? "bg-ink text-bg hover:bg-cyanv"
      : "border border-white/25 text-ink hover:border-cyanv hover:text-cyanv";
  return (
    <button
      ref={ref}
      onClick={onClick}
      className={`clip-btn px-7 py-3 font-display font-medium text-sm tracking-wide transition-colors duration-300 ${base} ${className}`}
    >
      {children}
    </button>
  );
}

export default MagButton;
