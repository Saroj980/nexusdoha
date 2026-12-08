"use client";

import React, { createContext, useContext, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AnimationContext = createContext({});

export const AnimationProvider = ({ children }: { children: React.ReactNode }) => {
    useEffect(() => {
        // Global GSAP settings
        gsap.defaults({ ease: "power2.out", duration: 0.6 });

        // GPU-accelerated transforms for silky performance
        gsap.config({ force3D: true });

        // Refresh ScrollTrigger on layout changes
        const refreshTimer = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);

        return () => {
            clearTimeout(refreshTimer);
        };
    }, []);

    return (
        <AnimationContext.Provider value={{}}>
            {children}
        </AnimationContext.Provider>
    );
};

export const useAnimation = () => useContext(AnimationContext);
