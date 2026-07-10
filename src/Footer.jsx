import Aperture from "./Components/Aperture";

function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <Aperture size={22} spin />
            <span className="font-display font-semibold tracking-[0.15em] text-lg">
              VIVO ABD
            </span>
          </div>
          <p className="text-sm text-inkmuted max-w-xs">
            Camera-first phones, built with ZEISS optics. This is a concept
            experience site.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-10 text-sm">
          <div>
            <p className="font-mono text-xs text-cyanv uppercase tracking-wider mb-3">
              Explore
            </p>
            <div className="flex flex-col gap-2 text-inkmuted">
              <span className="hover:text-ink cursor-pointer">Retail Desk</span>
              <span className="hover:text-ink cursor-pointer">Calendar</span>
              <span className="hover:text-ink cursor-pointer">Community</span>
            </div>
          </div>
          <div>
            <p className="font-mono text-xs text-cyanv uppercase tracking-wider mb-3">
              Follow
            </p>
            <div className="flex flex-col gap-2 text-inkmuted">
              <span className="hover:text-ink cursor-pointer">Instagram</span>
              <span className="hover:text-ink cursor-pointer">YouTube</span>
              <span className="hover:text-ink cursor-pointer">X</span>
            </div>
          </div>
          <div>
            <p className="font-mono text-xs text-cyanv uppercase tracking-wider mb-3">
              Support
            </p>
            <div className="flex flex-col gap-2 text-inkmuted">
              <span className="hover:text-ink cursor-pointer">
                Find a store
              </span>
              <span className="hover:text-ink cursor-pointer">
                Service centers
              </span>
            </div>
          </div>
        </div>
      </div>
      <p className="text-center text-xs text-inkmuted/60 mt-14 font-mono">
        © 2026 Vivo ABD Concept Experience — design demo
      </p>
    </footer>
  );
}
export default Footer;
