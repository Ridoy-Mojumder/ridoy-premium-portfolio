"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * Motion system — Lenis smooth scroll, hero line rise (timed to the
 * loader vanish), section reveals, manifesto word-colour scrub,
 * marquee scroll-velocity skew, giant-type parallax.
 */
export default function Motion() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Hero rising lines — start as the loader vanishes (~1.3s)
      gsap.fromTo(
        ".hero h1 .line > span",
        { yPercent: 112 },
        { yPercent: 0, duration: 1.15, ease: "power4.out", stagger: 0.13, delay: 1.15 }
      );
      gsap.fromTo(
        ".hero-badge, .hero-bottom, .hero-meta",
        { opacity: 0, y: 28 },
        { opacity: 1, y: 0, duration: 0.95, ease: "power3.out", stagger: 0.13, delay: 1.55 }
      );

      // Section reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.to(el, {
          opacity: 1, y: 0, duration: 0.95, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // Manifesto words light up while the hero object drifts apart
      const words = gsap.utils.toArray<HTMLElement>(".manifesto .w");
      if (words.length) {
        ScrollTrigger.create({
          trigger: ".manifesto-text",
          start: "top 80%",
          end: "bottom 42%",
          scrub: 0.4,
          onUpdate: (self) => {
            const n = Math.floor(self.progress * words.length);
            words.forEach((w, i) => w.classList.toggle("on", i < n));
          },
        });
      }

      // Marquee skews with scroll velocity, then settles
      const skewEl = document.querySelector<HTMLElement>(".marquee-skew");
      if (skewEl) {
        const skewSetter = gsap.quickSetter(skewEl, "skewX", "deg");
        const clampSkew = gsap.utils.clamp(-7, 7);
        let proxy = { skew: 0 };
        ScrollTrigger.create({
          trigger: ".marquee-band",
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const skew = clampSkew(self.getVelocity() / -260);
            if (Math.abs(skew) > Math.abs(proxy.skew)) {
              proxy.skew = skew;
              gsap.to(proxy, {
                skew: 0, duration: 0.85, ease: "power3", overwrite: true,
                onUpdate: () => skewSetter(proxy.skew),
              });
            }
          },
        });
      }

      // About giant name drifts sideways behind the content
      gsap.fromTo(".about-giant", { xPercent: 3 }, {
        xPercent: -7, ease: "none",
        scrollTrigger: { trigger: ".about", start: "top bottom", end: "bottom top", scrub: true },
      });

      // Footer giant wordmark rises into its crop
      gsap.fromTo(".footer-giant", { yPercent: 34 }, {
        yPercent: 10, ease: "none",
        scrollTrigger: { trigger: ".contact", start: "top bottom", end: "bottom bottom", scrub: true },
      });
    });

    // Anchor links ride Lenis instead of jumping
    const onAnchor = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target as HTMLElement, { duration: 1.4 });
      }
    };
    document.addEventListener("click", onAnchor);

    return () => {
      document.removeEventListener("click", onAnchor);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
