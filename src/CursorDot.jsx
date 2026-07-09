import gsap from "gsap";
import { useEffect, useRef } from "react";

function CursorDot() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const xTo = gsap.quickTo(ref.current, "x", {
      duration: 0.3,
      ease: "power3",
    });
    const yTo = gsap.quickTo(ref.current, "y", {
      duration: 0.3,
      ease: "power3",
    });
    const move = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div ref={ref} className="cursor-dot hidden md:block"></div>;
}
export default CursorDot;
