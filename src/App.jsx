import React, { useEffect } from "react";
import "./App.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import CursorDot from "./CursorDot";
import Lenis from "lenis";
import Nav from "./Nav";
import Hero from "./Hero";
import RetailNews from "./RetailNews";
import EventCalendar from "./EventCalendar";
import Community from "./Community";
import Footer from "./Footer";

function App() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!reduce) {
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);
  return (
    <React.Fragment>
      <CursorDot />
      <Nav />
      <Hero />
      <RetailNews />
      <EventCalendar />
      <Community />
      <Footer />
    </React.Fragment>
  );
}

export default App;
