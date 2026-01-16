"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SecretGuest() {
    const containerRef = useRef<HTMLDivElement>(null);
    const maskRef = useRef<HTMLDivElement>(null);

    return (
        <section ref={containerRef} className="relative h-screen bg-black flex items-center justify-center overflow-hidden">
            {/* Background Smoke Effect (CSS) */}
            <div className="absolute inset-0 z-0 opacity-30 bg-[url('https://media.giphy.com/media/3o7WIPkwh4m4yFs5nG/giphy.gif')] bg-cover bg-center mix-blend-screen pointer-events-none"></div>

            <div className="relative z-10 flex flex-col items-center">
                <div ref={maskRef} className="text-9xl mb-8 opacity-90 animate-pulse">
                    🎭
                </div>
                <h2 className="font-ritual text-3xl md:text-5xl text-gray-400 tracking-widest text-center">
                    THE IDENTITY REMAINS HIDDEN
                </h2>
            </div>
        </section>
    );
}
