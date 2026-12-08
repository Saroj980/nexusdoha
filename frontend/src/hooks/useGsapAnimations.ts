"use client";

import { useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────
   useGsapScrollReveal
   Fade / slide / scale elements on scroll entry
   ───────────────────────────────────────────── */
interface ScrollRevealOptions {
  y?: number;
  x?: number;
  opacity?: number;
  scale?: number;
  duration?: number;
  delay?: number;
  stagger?: number;
  ease?: string;
  start?: string;
  once?: boolean;
}

export function useGsapScrollReveal<T extends HTMLElement>(
  options: ScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      y = 40,
      x = 0,
      opacity = 0,
      scale = 1,
      duration = 0.8,
      delay = 0,
      stagger = 0.15,
      ease = "power3.out",
      start = "top 85%",
      once = true,
    } = options;

    const targets = el.children.length > 1 ? el.children : el;

    gsap.set(targets, { opacity, y, x, scale });

    const tween = gsap.to(targets, {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      duration,
      delay,
      stagger,
      ease,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: once
          ? "play none none none"
          : "play none none reverse",
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return ref;
}

/* ─────────────────────────────────────────────
   useGsapCounter
   Animate a number from 0 → target on scroll
   ───────────────────────────────────────────── */
interface CounterOptions {
  target: number;
  duration?: number;
  delay?: number;
  suffix?: string;
  prefix?: string;
  start?: string;
}

export function useGsapCounter(options: CounterOptions) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      target,
      duration = 2,
      delay = 0,
      suffix = "",
      prefix = "",
      start = "top 80%",
    } = options;

    const obj = { value: 0 };

    const tween = gsap.to(obj, {
      value: target,
      duration,
      delay,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: "play none none none",
      },
      onUpdate: () => {
        el.textContent = `${prefix}${Math.round(obj.value).toLocaleString()}${suffix}`;
      },
      onComplete: () => {
        // Subtle scale pulse on completion
        gsap.fromTo(
          el,
          { scale: 1 },
          { scale: 1.08, duration: 0.2, yoyo: true, repeat: 1, ease: "power2.inOut" }
        );
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return ref;
}

/* ─────────────────────────────────────────────
   useGsapImageReveal
   ClipPath reveal animation for images on scroll
   ───────────────────────────────────────────── */
interface ImageRevealOptions {
  direction?: "left" | "right" | "bottom" | "top";
  duration?: number;
  delay?: number;
  ease?: string;
  start?: string;
}

export function useGsapImageReveal<T extends HTMLElement>(
  options: ImageRevealOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      direction = "left",
      duration = 1,
      delay = 0,
      ease = "power3.inOut",
      start = "top 80%",
    } = options;

    const clipPaths: Record<string, { from: string; to: string }> = {
      left: {
        from: "inset(0 100% 0 0)",
        to: "inset(0 0% 0 0)",
      },
      right: {
        from: "inset(0 0 0 100%)",
        to: "inset(0 0 0 0%)",
      },
      bottom: {
        from: "inset(100% 0 0 0)",
        to: "inset(0% 0 0 0)",
      },
      top: {
        from: "inset(0 0 100% 0)",
        to: "inset(0 0 0% 0)",
      },
    };

    const { from, to } = clipPaths[direction];

    gsap.set(el, { clipPath: from });

    const tween = gsap.to(el, {
      clipPath: to,
      duration,
      delay,
      ease,
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: "play none none none",
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return ref;
}

/* ─────────────────────────────────────────────
   useGsapMagnetic
   Subtle magnetic pull toward cursor on hover
   ───────────────────────────────────────────── */
export function useGsapMagnetic<T extends HTMLElement>(strength: number = 0.3) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Skip on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;

      gsap.to(el, {
        x: dx,
        y: dy,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.5,
        ease: "elastic.out(1, 0.4)",
      });
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [strength]);

  return ref;
}

/* ─────────────────────────────────────────────
   useGsapTextSplit
   Stagger words or characters into view
   ───────────────────────────────────────────── */
interface TextSplitOptions {
  type?: "words" | "chars";
  duration?: number;
  stagger?: number;
  ease?: string;
  y?: number;
  delay?: number;
}

export function useGsapTextSplit<T extends HTMLElement>(
  options: TextSplitOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      type = "words",
      duration = 0.7,
      stagger = 0.04,
      ease = "power3.out",
      y = 30,
      delay = 0,
    } = options;

    const text = el.textContent || "";
    const parts = type === "words" ? text.split(/\s+/) : text.split("");

    // Store original content
    const originalHTML = el.innerHTML;

    el.innerHTML = "";
    el.style.overflow = "hidden";

    const wrappers: HTMLSpanElement[] = [];

    parts.forEach((part) => {
      const wrapper = document.createElement("span");
      wrapper.style.display = "inline-block";
      wrapper.style.overflow = "hidden";

      const inner = document.createElement("span");
      inner.style.display = "inline-block";
      inner.textContent = part + (type === "words" ? "\u00A0" : "");
      wrapper.appendChild(inner);

      el.appendChild(wrapper);
      wrappers.push(inner);
    });

    gsap.set(wrappers, { y, opacity: 0 });

    const tween = gsap.to(wrappers, {
      y: 0,
      opacity: 1,
      duration,
      stagger,
      ease,
      delay,
    });

    return () => {
      tween.kill();
      el.innerHTML = originalHTML;
    };
  }, []);

  return ref;
}

/* ─────────────────────────────────────────────
   useGsapParallax
   Parallax scroll offset on an element
   ───────────────────────────────────────────── */
interface ParallaxOptions {
  speed?: number;
  start?: string;
  end?: string;
}

export function useGsapParallax<T extends HTMLElement>(
  options: ParallaxOptions = {}
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const {
      speed = 0.3,
      start = "top bottom",
      end = "bottom top",
    } = options;

    const tween = gsap.to(el, {
      yPercent: -15 * speed,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start,
        end,
        scrub: 1,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return ref;
}

/* ─────────────────────────────────────────────
   useGsap3DTilt
   3D perspective tilt following cursor on cards
   ───────────────────────────────────────────── */
export function useGsap3DTilt<T extends HTMLElement>(
  intensity: number = 8
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Skip on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    el.style.transformStyle = "preserve-3d";
    el.style.perspective = "800px";

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const xPct = (x / rect.width - 0.5) * 2;
      const yPct = (y / rect.height - 0.5) * 2;

      gsap.to(el, {
        rotateY: xPct * intensity,
        rotateX: -yPct * intensity,
        duration: 0.4,
        ease: "power2.out",
        transformPerspective: 800,
      });
    };

    const handleLeave = () => {
      gsap.to(el, {
        rotateY: 0,
        rotateX: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.5)",
      });
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [intensity]);

  return ref;
}
