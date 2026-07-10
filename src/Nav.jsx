import { useState } from "react";
import Aperture from "./Components/Aperture";
import MagButton from "./Components/MagButton";

function Nav() {
  const [open, setOpen] = useState(false);
  const goto = (id) => {
    setOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-bg/60 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <div
          className="flex items-center gap-2.5 cursor-pointer"
          onClick={() => goto("#hero")}
        >
          <Aperture size={22} />
          <span className="font-display font-semibold tracking-[0.15em] text-lg">
            VIVO ABD
          </span>
        </div>
        <div className="hidden md:flex items-center gap-9 text-sm text-inkmuted font-medium">
          {[
            ["Retail Desk", "#news"],
            ["Calendar", "#events"],
            ["Community", "#community"],
          ].map(([label, id]) => (
            <span
              key={id}
              onClick={() => goto(id)}
              className="hover:text-ink cursor-pointer transition-colors"
            >
              {label}
            </span>
          ))}
        </div>
        <div className="hidden md:block">
          <MagButton onClick={() => goto("#events")} variant="outline">
            Find a store
          </MagButton>
        </div>
        <button className="md:hidden text-ink" onClick={() => setOpen(!open)}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
              d={open ? "M6 6L18 18M6 18L18 6" : "M4 7H20M4 12H20M4 17H20"}
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-bgraise border-t border-white/5 px-6 py-5 flex flex-col gap-4 text-inkmuted">
          {[
            ["Retail Desk", "#news"],
            ["Calendar", "#events"],
            ["Community", "#community"],
          ].map(([label, id]) => (
            <span key={id} onClick={() => goto(id)} className="text-base">
              {label}
            </span>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Nav;
