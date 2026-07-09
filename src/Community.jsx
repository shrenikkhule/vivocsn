import gsap from "gsap";
import { useEffect, useRef } from "react";
import SectionHead from "./Components/SectionHead";
function TiltCard({ children, className = "" }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(ref.current, {
      rotateY: px * 14,
      rotateX: -py * 14,
      duration: 0.4,
      ease: "power2.out",
      transformPerspective: 700,
    });
  };
  const onLeave = () =>
    gsap.to(ref.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: "power3.out",
    });
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

function Community() {
  const influencers = [
    {
      name: "@rhea.frames",
      quote: "Shot the entire monsoon series on X200 low-light mode.",
      followers: "212K",
      grad: "from-bluev to-violetv",
    },
    {
      name: "@karan.clicks",
      quote: "ZEISS bokeh at f/1.8 changed how I shoot portraits.",
      followers: "184K",
      grad: "from-cyanv to-bluev",
    },
    {
      name: "@studio.noor",
      quote: "Street photography feels cinematic straight out of camera.",
      followers: "96K",
      grad: "from-violetv to-amberv",
    },
    {
      name: "@theframegrid",
      quote: "Night mode handles neon signs better than my mirrorless.",
      followers: "301K",
      grad: "from-amberv to-bluev",
    },
    {
      name: "@mira.exposures",
      quote: "8K video stabilization made handheld reels effortless.",
      followers: "150K",
      grad: "from-bluev to-cyanv",
    },
  ];

  const communityShots = [
    {
      user: "@ananya.k",
      grad: "from-bluev/40 to-violetv/30",
      likes: "3.2K",
    },
    {
      user: "@devsphoto",
      grad: "from-cyanv/40 to-bluev/30",
      likes: "1.8K",
    },
    {
      user: "@light.trails",
      grad: "from-violetv/40 to-amberv/30",
      likes: "4.6K",
    },
    {
      user: "@urbn.frame",
      grad: "from-amberv/40 to-cyanv/30",
      likes: "2.1K",
    },
    {
      user: "@noor.shoots",
      grad: "from-bluev/40 to-cyanv/30",
      likes: "5.4K",
    },
    {
      user: "@rk.visuals",
      grad: "from-violetv/40 to-bluev/30",
      likes: "980",
    },
  ];

  const gridRef = useRef(null);
  useEffect(() => {
    gsap.fromTo(
      gridRef.current.querySelectorAll(".shot-card"),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
      },
    );
  }, []);

  const chips = [
    "#VivoMoments",
    "#ShotOnVivo",
    "#ZEISSlook",
    "#VivoCreators",
    "#NightModeOn",
    "#VivoStudio",
  ];

  return (
    <section id="community" className="relative py-28 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHead
          eyebrow="Community"
          title="Social & influencer corner"
          sub="The creators shooting daily on Vivo devices, and the community feed they inspire."
        />
      </div>

      <div className="mb-16 overflow-hidden">
        <div className="marquee-track">
          {[...influencers, ...influencers].map((p, i) => (
            <div
              key={i}
              className="w-80 shrink-0 mx-3 bg-bgcard border border-white/5 rounded-2xl p-6"
            >
              <div
                className={`w-11 h-11 rounded-full bg-gradient-to-br ${p.grad} mb-4`}
              ></div>
              <p className="text-sm text-ink/90 leading-relaxed mb-4">
                "{p.quote}"
              </p>
              <div className="flex items-center justify-between text-xs font-mono text-inkmuted">
                <span>{p.name}</span>
                <span>{p.followers} followers</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-16"
        >
          {communityShots.map((s, i) => (
            <TiltCard key={i} className="shot-card">
              <div
                className={`relative aspect-[4/5] rounded-2xl bg-gradient-to-br ${s.grad} border border-white/10 overflow-hidden flex flex-col justify-end p-4`}
              >
                <div className="absolute inset-0 [background:radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)]"></div>
                <div className="relative flex items-center justify-between">
                  <span className="text-xs font-mono">{s.user}</span>
                  <span className="flex items-center gap-1 text-xs font-mono">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="#FF6B81"
                    >
                      <path d="M12 21s-7.5-4.6-10-9C.3 8.2 2 4 6 4c2.2 0 3.7 1.2 4.8 2.7C11.9 5.2 13.4 4 15.6 4c4 0 5.7 4.2 4 8-2.5 4.4-10 9-10 9z" />
                    </svg>
                    {s.likes}
                  </span>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        <div className="border-t border-white/5 pt-10 overflow-hidden">
          <div className="marquee-track reverse">
            {[...chips, ...chips].map((c, i) => (
              <span
                key={i}
                className="font-display text-xl md:text-2xl text-inkmuted/50 px-6 whitespace-nowrap hover:text-cyanv transition-colors"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default Community;
