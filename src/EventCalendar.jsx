import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import SectionHead from "./Components/SectionHead";

function EventCalendar() {
  const [filter, setFilter] = useState("All");
  const listRef = useRef(null);
  const lineRef = useRef(null);
  const eventData = [
    {
      day: "14",
      mon: "JUL",
      title: "X200 Flagship Launch Night",
      type: "Launch",
      place: "Mumbai · Jio World Drive",
      time: "6:30 PM",
    },
    {
      day: "18",
      mon: "JUL",
      title: "Trade-in Week Kickoff",
      type: "Sale",
      place: "All partner outlets",
      time: "All day",
    },
    {
      day: "20",
      mon: "JUL",
      title: "Bandra Experience Store Opening",
      type: "Pop-up",
      place: "Mumbai · Bandra West",
      time: "11:00 AM",
    },
    {
      day: "26",
      mon: "JUL",
      title: "Night Photography Walk with creators",
      type: "Pop-up",
      place: "Delhi · Lodhi Art District",
      time: "5:00 PM",
    },
    {
      day: "02",
      mon: "AUG",
      title: "Campus Tour: Vivo x Student Days",
      type: "Pop-up",
      place: "Pune · FC Road kiosks",
      time: "10:00 AM",
    },
    {
      day: "09",
      mon: "AUG",
      title: "Y-series Anniversary Sale",
      type: "Sale",
      place: "Online + in-store",
      time: "12:00 AM",
    },
    {
      day: "15",
      mon: "AUG",
      title: "Independence Weekend Launch Pop-up",
      type: "Launch",
      place: "Bengaluru · Indiranagar",
      time: "4:00 PM",
    },
  ];

  const filterTypes = ["All", "Launch", "Pop-up", "Sale"];
  const typeDot = {
    Launch: "bg-bluev",
    "Pop-up": "bg-cyanv",
    Sale: "bg-amberv",
  };

  const filtered =
    filter === "All" ? eventData : eventData.filter((e) => e.type === filter);

  useEffect(() => {
    const items = listRef.current.querySelectorAll(".event-row");
    gsap.fromTo(
      items,
      { x: -24, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.55,
        stagger: 0.07,
        ease: "power2.out",
      },
    );
  }, [filter]);

  useEffect(() => {
    gsap.fromTo(
      lineRef.current,
      { scaleY: 0 },
      {
        scaleY: 1,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: {
          trigger: listRef.current,
          start: "top 75%",
          end: "bottom 85%",
          scrub: 0.6,
        },
      },
    );
  }, []);

  return (
    <section id="events" className="relative py-28 md:py-36 bg-bgraise">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <SectionHead
          eyebrow="On the Calendar"
          title="Where to find Vivo next"
          sub="Launch nights, retail pop-ups, and sale windows — filter by what you're after."
        />

        <div className="flex flex-wrap gap-2.5 mb-12">
          {filterTypes.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wide border transition-colors ${filter === f ? "bg-ink text-bg border-ink" : "border-white/15 text-inkmuted hover:border-white/40"}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div ref={listRef} className="relative">
          <div
            ref={lineRef}
            className="hidden md:block absolute left-[86px] top-2 bottom-2 w-px bg-gradient-to-b from-cyanv via-bluev to-violetv"
          ></div>
          <div className="flex flex-col gap-3">
            {filtered.map((e, i) => (
              <div
                key={i}
                className="event-row group flex items-center gap-6 bg-bgcard/60 hover:bg-bgcard border border-white/5 hover:border-white/15 rounded-2xl px-5 py-4 md:px-6 transition-colors"
              >
                <div className="w-16 shrink-0 text-center relative z-10">
                  <div className="font-display font-semibold text-2xl leading-none">
                    {e.day}
                  </div>
                  <div className="font-mono text-[10px] text-inkmuted tracking-widest mt-1">
                    {e.mon}
                  </div>
                </div>
                <div
                  className={`w-2.5 h-2.5 rounded-full shrink-0 ${typeDot[e.type]}`}
                ></div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-display text-base md:text-lg truncate">
                    {e.title}
                  </h4>
                  <p className="text-sm text-inkmuted truncate">{e.place}</p>
                </div>
                <div className="hidden sm:block text-xs font-mono text-inkmuted shrink-0">
                  {e.time}
                </div>
                <svg
                  className="shrink-0 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <path
                    d="M5 12H19M19 12L13 6M19 12L13 18"
                    stroke="#22D3EE"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
export default EventCalendar;
