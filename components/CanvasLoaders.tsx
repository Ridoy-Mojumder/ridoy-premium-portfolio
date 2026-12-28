"use client";

import dynamic from "next/dynamic";

// Three.js loads after first paint; text is readable before any canvas.
export const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false });
export const Conveyor = dynamic(() => import("./Conveyor"), { ssr: false });
