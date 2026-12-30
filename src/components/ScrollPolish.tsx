"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Smooth scrolling, one fade-up per section, the nav button once the form is off screen, and the card light. */
export function ScrollPolish() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;

    const form = document.getElementById("register");
    const formSeen = new IntersectionObserver(([e]) => {
      root.classList.toggle("cta-on", !e.isIntersecting && e.boundingClientRect.top < 0);
    });
    if (form) formSeen.observe(form);

    // Phones: the bottom button steps aside while the same button is on screen in a section.
    const near = new Set<Element>();
    const inlineCta = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target)));
      root.classList.toggle("cta-near", near.size > 0);
    });
    document.querySelectorAll('section a.btn[href="#register"]').forEach((b) => inlineCta.observe(b));

    const onScroll = () => root.classList.toggle("scrolled", scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    let lenis: Lenis | undefined;
    let reveal: IntersectionObserver | undefined;
    if (!reduced) {
      lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: true });
      reveal = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          reveal?.unobserve(e.target);
        }),
        { rootMargin: "0px 0px -10% 0px" },
      );
      document.querySelectorAll(".page > section:not(.hero)").forEach((s) => {
        if (s.getBoundingClientRect().top < innerHeight) return;
        s.classList.add("reveal");
        reveal?.observe(s);
      });
      if (fine) document.addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      formSeen.disconnect();
      inlineCta.disconnect();
      reveal?.disconnect();
      lenis?.destroy();
      removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);
  return null;
}
