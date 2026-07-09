import { useEffect, useRef } from "react";
import Aperture from "./Aperture";
import gsap from "gsap";

const accentMap = {
  cyan: { text: "text-cyanv", bar: "from-cyanv to-bluev" },
  violet: { text: "text-violetv", bar: "from-violetv to-bluev" },
  amber: { text: "text-amberv", bar: "from-amberv to-violetv" },
};

function SectionHead({ eyebrow, title, sub, accent = "cyan" }) {
  const ref = useRef(null);
  const tone = accentMap[accent] ?? accentMap.cyan;

  useEffect(() => {
    gsap.fromTo(
      ref.current.children,
      { y: 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      },
    );
  }, []);

  return (
    <div ref={ref} className="max-w-2xl mb-14">
      <div className="flex items-center gap-3 mb-4">
        <span className={`h-px w-6 bg-linear-to-r ${tone.bar}`} />
        <Aperture size={16} />
        <span
          className={`font-mono text-xs tracking-[0.3em] uppercase ${tone.text}`}
        >
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-tight">
        {title}
      </h2>
      {sub && <p className="mt-4 text-inkmuted">{sub}</p>}
    </div>
  );
}

export default SectionHead;
