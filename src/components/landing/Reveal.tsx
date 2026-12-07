"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Fades in every [data-reveal] element on scroll (same motion as /services). */
export default function Reveal() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      if (reduced) { gsap.set(els, { opacity: 1, y: 0 }); return; }
      gsap.set(els, { opacity: 0, y: 32 });
      ScrollTrigger.batch(els, {
        start: "top 92%",
        onEnter: (targets) => {
          gsap.to(targets, { opacity: 1, y: 0, duration: 0.8, ease: "expo.out", stagger: 0.08, overwrite: true });
        },
      });
    });
    return () => ctx.revert();
  }, []);
  return null;
}
