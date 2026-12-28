"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Loader — R. mark, counter, hairline, smooth vanish.
 * Short (~1.4s), never traps: safety timeout force-removes it,
 * reduced-motion skips it entirely. Signals the hero object to converge
 * the moment the vanish starts, so loader → hero is one shot.
 */
export default function Loader() {
  const [count, setCount] = useState(0);
  const [vanish, setVanish] = useState(false);
  const [gone, setGone] = useState(false);
  const doneRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      if (doneRef.current) return;
      doneRef.current = true;
      (window as unknown as { __rmLoaderDone?: boolean }).__rmLoaderDone = true;
      window.dispatchEvent(new Event("rm:loader-done"));
      setVanish(true);
      document.documentElement.style.overflow = "";
      window.setTimeout(() => setGone(true), 850);
    };
    if (reduced) {
      finish();
      setGone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const DURATION = 1150;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else window.setTimeout(finish, 140);
    };
    raf = requestAnimationFrame(tick);
    const safety = window.setTimeout(finish, 2600);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(safety);
      document.documentElement.style.overflow = "";
    };
  }, []);

  if (gone) return null;
  return (
    <div className={`loader${vanish ? " vanish" : ""}`} aria-hidden="true">
      <div className="loader-inner">
        <span className="loader-mark">R<i>.</i></span>
        <span className="loader-label">Ridoy Mojumder — Portfolio</span>
      </div>
      <div className="loader-foot">
        <span className="loader-count">{count}</span>
        <span className="loader-line"><i style={{ transform: `scaleX(${count / 100})` }} /></span>
        <span className="loader-label">Dhaka, BD</span>
      </div>
    </div>
  );
}
