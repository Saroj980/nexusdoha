"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function LoadingScreen() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!overlayRef.current) return;

    const tl = gsap.timeline({
      onComplete: () => setVisible(false),
    });

    // 1. Logo scales up + fades in + rotates
    tl.fromTo(
      logoRef.current,
      { scale: 0.6, opacity: 0, filter: "blur(10px)", rotation: -360 },
      { scale: 1, opacity: 1, filter: "blur(0px)", rotation: 0, duration: 1.2, ease: "power3.out" }
    );

    // 2. Gold accent line expands
    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 0.6, ease: "power2.inOut" },
      "-=0.3"
    );

    // 3. Brand text fades in
    tl.fromTo(
      textRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
      "-=0.2"
    );

    // 4. Hold briefly
    tl.to({}, { duration: 0.4 });

    // 5. Curtain wipe exit
    tl.to(overlayRef.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.8,
      ease: "power3.inOut",
    });

    // Safety timeout
    const maxTimer = setTimeout(() => {
      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.6,
          ease: "power3.inOut",
          onComplete: () => setVisible(false),
        });
      }
    }, 3500);

    return () => {
      tl.kill();
      clearTimeout(maxTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #ffffff 0%, #f9fafb 50%, #f3f4f6 100%)",
        clipPath: "inset(0 0 0% 0)",
      }}
    >
      {/* Logo */}
      <div
        ref={logoRef}
        style={{
          opacity: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.75rem",
        }}
      >
        <img 
          src="/nexus-doha-logo.png" 
          alt="Nexus Doha" 
          style={{ height: '80px', width: 'auto', objectFit: 'contain' }} 
        />
      </div>

      {/* Gold accent line */}
      <div
        ref={lineRef}
        style={{
          width: "80px",
          height: "3px",
          background: "linear-gradient(90deg, hsl(40, 60%, 55%), hsl(40, 70%, 40%))",
          borderRadius: "999px",
          marginTop: "1rem",
          transformOrigin: "center",
          transform: "scaleX(0)",
        }}
      />

      {/* Subtext */}
      <div
        ref={textRef}
        style={{
          marginTop: "1rem",
          fontSize: "0.8rem",
          fontWeight: 500,
          color: "rgba(15, 23, 42, 0.6)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          opacity: 0,
        }}
      >
        Premium Qatar Tourism
      </div>
    </div>
  );
}
