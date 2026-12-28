"use client";

import { useEffect, useState } from "react";

/** Floating pill nav — logo pill, outlined links pill, filled light CTA. */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nav${scrolled ? " scrolled" : ""}`}>
      <div className="wrap nav-inner">
        <a href="#top" className="nav-logo" aria-label="Ridoy Mojumder — home">
          R<i>.</i>
        </a>
        <nav className="nav-pill" aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="/free-fix">Free fix</a>
        </nav>
        <div className="nav-actions">
          <a href="/contact" className="nav-contact">Contact</a>
          <a href="/contact" className="nav-cta">Start a project</a>
        </div>
      </div>
    </header>
  );
}
