"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  x?: number;
  scale?: number;
  className?: string;
}

/* ── FadeIn ── */
export const FadeIn = ({
  children,
  delay = 0,
  duration = 0.5,
  className = "",
}: RevealProps) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ── FadeInUp — with blur-to-clear ── */
export const FadeInUp = ({
  children,
  delay = 0,
  duration = 0.7,
  y = 30,
  className = "",
}: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, y, filter: "blur(6px)" }}
    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      filter: { duration: duration * 0.7 },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ── ScaleIn — with micro-rotation ── */
export const ScaleIn = ({
  children,
  delay = 0,
  duration = 0.6,
  scale = 0.94,
  className = "",
}: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, scale, rotate: 0.5 }}
    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ── SlideInLeft ── */
export const SlideInLeft = ({
  children,
  delay = 0,
  duration = 0.7,
  x = -50,
  className = "",
}: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, x }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ── SlideInRight ── */
export const SlideInRight = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 50,
  className = "",
}: RevealProps) => (
  <motion.div
    initial={{ opacity: 0, x }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ── StaggerContainer ── */
export const StaggerContainer = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-60px" }}
    variants={{
      hidden: {},
      show: {
        transition: {
          staggerChildren: 0.12,
          delayChildren: 0.1,
        },
      },
    }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ── StaggerItem — spring with blur ── */
export const StaggerItem = ({
  children,
  y = 25,
  className = "",
  style,
}: {
  children: React.ReactNode;
  y?: number;
  className?: string;
  style?: React.CSSProperties;
}) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y, filter: "blur(4px)" },
      show: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
          type: "spring",
          stiffness: 100,
          damping: 15,
          filter: { duration: 0.3 },
        },
      },
    }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);

/* ── RevealOnScroll — GSAP clipPath wipe ── */
export const RevealOnScroll = ({
  children,
  direction = "bottom",
  className = "",
}: {
  children: React.ReactNode;
  direction?: "left" | "right" | "bottom" | "top";
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const clipMap: Record<string, { from: string; to: string }> = {
      left: { from: "inset(0 100% 0 0)", to: "inset(0 0% 0 0)" },
      right: { from: "inset(0 0 0 100%)", to: "inset(0 0 0 0%)" },
      bottom: { from: "inset(0 0 100% 0)", to: "inset(0 0 0% 0)" },
      top: { from: "inset(100% 0 0 0)", to: "inset(0% 0 0 0)" },
    };

    const { from, to } = clipMap[direction];
    gsap.set(el, { clipPath: from });

    const tween = gsap.to(el, {
      clipPath: to,
      duration: 1,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: el,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
};

/* ── ParallaxSection — scroll offset wrapper ── */
export const ParallaxSection = ({
  children,
  speed = 0.3,
  className = "",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tween = gsap.to(el, {
      yPercent: -10 * speed,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [speed]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
};
