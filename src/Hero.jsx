import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
import Aperture from "./Components/Aperture";
import MagButton from "./Components/MagButton";

function Hero() {
  const bladesRef = useRef(null);
  const headRef = useRef(null);
  const orbARef = useRef(null);
  const orbBRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const tl = gsap.timeline({ delay: 0.15 });
    if (!reduce && bladesRef.current) {
      const blades = bladesRef.current.querySelectorAll(".blade");
      tl.to(blades, {
        scale: 0.08,
        rotate: "+=48",
        opacity: 0,
        duration: 1.15,
        ease: "power3.inOut",
        stagger: 0.045,
      }).to(bladesRef.current, { opacity: 0, duration: 0.3 }, "-=0.2");
    } else {
      tl.set(bladesRef.current, { opacity: 0 });
    }
    tl.fromTo(
      headRef.current.children,
      { y: 26, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.09,
        ease: "power3.out",
      },
      "-=0.5",
    );

    if (!reduce) {
      gsap.to(orbARef.current, {
        y: 40,
        x: 20,
        duration: 6,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
      gsap.to(orbBRef.current, {
        y: -30,
        x: -25,
        duration: 7.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    }
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-16 bg-bg"
    >
      {/* depth vignette behind everything */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at 50% 30%, #1A1750 0%, #0B0E2A 45%, #060818 80%)",
        }}
      ></div>

      {/* cool orb: cyan → blue, top left */}
      <div
        ref={orbARef}
        className="glow-orb absolute -top-24 -left-24 w-[26rem] h-[26rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, #22D3EEB3 0%, #3B5BFF66 42%, transparent 72%)",
        }}
      ></div>

      {/* warm orb: violet → amber, bottom right — gives the cool orb something to push against */}
      <div
        ref={orbBRef}
        className="glow-orb absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle at 65% 65%, #8B5CF6A6 0%, #FFB86B3D 48%, transparent 75%)",
        }}
      ></div>

      <div className="absolute inset-0 card-grid-line opacity-30 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"></div>

      <div
        ref={bladesRef}
        className="absolute inset-0 flex items-center justify-center z-20 bg-bg pointer-events-none"
      >
        <Aperture size={520} blades={10} />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full relative z-10">
        <div ref={headRef} className="max-w-3xl">
          <p className="flex items-center gap-2 font-mono text-xs tracking-[0.3em] text-cyanv uppercase mb-6">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amberv opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amberv"></span>
            </span>
            Camera Reimagined — ZEISS Optics Inside
          </p>
          <h1 className="font-display font-semibold text-5xl sm:text-6xl md:text-7xl leading-[1.03] tracking-tight">
            Shot on{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(100deg, #22D3EE 0%, #3B5BFF 42%, #8B5CF6 78%, #D8B4FE 100%)",
              }}
            >
              Vivo ABD.
            </span>
            <br /> Seen by everyone.
          </h1>
          <p className="mt-6 text-inkmuted text-lg max-w-lg">
            Retail drops, live launch events, and a community shooting on-device
            every day — all in one aperture.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagButton
              onClick={() =>
                document
                  .querySelector("#news")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Explore retail drops
            </MagButton>
            <MagButton
              variant="outline"
              onClick={() =>
                document
                  .querySelector("#events")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View event calendar
            </MagButton>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-inkmuted">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase">
          Scroll
        </span>
        <div className="w-px h-10 bg-linear-to-b from-cyanv to-transparent"></div>
      </div>
    </section>
  );
}
export default Hero;
