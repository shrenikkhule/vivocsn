import gsap from "gsap";
import { useEffect, useRef } from "react";
import SectionHead from "./Components/SectionHead";

function RetailNews() {
  const newsData = [
    {
      tag: "Launch",
      color: "bluev",
      title: "V-series X200 lands in 480 stores nationwide",
      date: "Jul 14",
      blurb:
        "The flagship camera phone hits shelves with in-store ZEISS photography demos.",
    },
    {
      tag: "Offer",
      color: "amberv",
      title: "Trade-in week: up to ₹18,000 off any V-series",
      date: "Jul 18–24",
      blurb:
        "Walk into any partner outlet for an instant valuation on your current phone.",
    },
    {
      tag: "Store",
      color: "cyanv",
      title: "New flagship experience store opens in Bandra",
      date: "Jul 20",
      blurb:
        "A photography-first retail concept with a working studio and print bar.",
    },
    {
      tag: "Launch",
      color: "bluev",
      title: "Y-series mid-range refresh restocked online",
      date: "Jul 22",
      blurb: "Back in stock after the first drop sold out in nine hours.",
    },
    {
      tag: "Offer",
      color: "amberv",
      title: "Student pricing now live at campus kiosks",
      date: "Jul 25–31",
      blurb:
        "Verified students get bundled accessories at partner university pop-ups.",
    },
    {
      tag: "Store",
      color: "cyanv",
      title: "Vivo ABD Studio counters open inside 40 more malls",
      date: "Aug 02",
      blurb:
        "Try the full lens kit lineup before you buy, no appointment needed.",
    },
  ];

  function tagColor(c) {
    return {
      bluev: "bg-bluev/15 text-bluev border-bluev/30",
      amberv: "bg-amberv/15 text-amberv border-amberv/30",
      cyanv: "bg-cyanv/15 text-cyanv border-cyanv/30",
    }[c];
  }

  const gridRef = useRef(null);
  useEffect(() => {
    const cards = gridRef.current.querySelectorAll(".news-card");
    gsap.fromTo(
      cards,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.75,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: gridRef.current, start: "top 82%" },
      },
    );
  }, []);

  const tickerItems = [...newsData, ...newsData];

  return (
    <section id="news" className="relative py-28 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHead
          eyebrow="Retail Desk"
          title="Retail news, as it lands"
          sub="Store openings, restocks, and limited offers from the Vivo ABD retail network — updated as it happens."
        />
      </div>

      <div className="mb-14 border-y border-white/5 py-3 overflow-hidden">
        <div className="marquee-track">
          {tickerItems.map((n, i) => (
            <span
              key={i}
              className="flex items-center font-mono text-xs text-inkmuted uppercase tracking-widest px-6 whitespace-nowrap"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full mr-3 bg-${n.color}`}
              ></span>
              {n.title}
              <span className="mx-6 text-white/10">/</span>
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {newsData.map((n, i) => (
            <article
              key={i}
              className="news-card group relative bg-bgcard border border-white/5 rounded-2xl p-6 hover:border-white/15 transition-colors duration-300 overflow-hidden"
            >
              <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-white/5 blur-2xl group-hover:bg-white/10 transition-colors"></div>
              <div className="flex items-center justify-between mb-5 relative">
                <span
                  className={`text-[11px] font-mono uppercase tracking-wide px-2.5 py-1 rounded-full border ${tagColor(n.color)}`}
                >
                  {n.tag}
                </span>
                <span className="text-xs font-mono text-inkmuted">
                  {n.date}
                </span>
              </div>
              <h3 className="font-display font-medium text-lg leading-snug mb-3 relative">
                {n.title}
              </h3>
              <p className="text-sm text-inkmuted relative">{n.blurb}</p>
              <div className="mt-5 flex items-center gap-1.5 text-sm text-ink/80 group-hover:text-cyanv transition-colors relative">
                Read dispatch
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  <path
                    d="M5 12H19M19 12L13 6M19 12L13 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default RetailNews;
