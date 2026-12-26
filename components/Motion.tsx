"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/** All scroll motion lives here and targets data attributes, so sections stay server components. */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);

      gsap.from("[data-line]", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power4.out" });
      gsap.from("[data-after]", { opacity: 0, y: 20, delay: 0.7, stagger: 0.1 });
      gsap.fromTo("[data-word]", { opacity: 0.15 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: "[data-words]", start: "top 80%", end: "bottom 50%", scrub: true } });
      gsap.from("[data-draw]", { scaleY: 0, ease: "none", scrollTrigger: { trigger: "[data-timeline]", start: "top 70%", end: "bottom 70%", scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const v = { n: 0 };
        gsap.to(v, { n: end, duration: 1.6, scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => { el.textContent = v.n.toFixed(end % 1 ? 2 : 0); } });
      });
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) =>
        gsap.from(el, { opacity: 0, y: 40, duration: 0.8, scrollTrigger: { trigger: el, start: "top 90%", once: true } })
      );
      return () => { gsap.ticker.remove(tick); lenis.destroy(); };
    });
    // Desktop only: each project card shrinks back as the next one slides over it.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
      cards.slice(0, -1).forEach((card, i) =>
        gsap.to(card, { scale: 0.92, ease: "none", scrollTrigger: { trigger: cards[i + 1].parentElement, start: "top bottom", end: "top 20%", scrub: true } })
      );
    });
    return () => mm.revert();
  }, []);
  return null;
}
