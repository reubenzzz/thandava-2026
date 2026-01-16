"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

export default function AboutCollege() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top center",
                end: "bottom center",
                scrub: 1,
            },
        });

        tl.from(textRef.current, {
            y: 100,
            opacity: 0,
            duration: 1,
        });
    }, []);

    return (
        <section
            id="about-college"
            ref={containerRef}
            className="relative min-h-screen flex items-center justify-center p-10 overflow-hidden bg-brand-charcoal"
        >
            {/* Background Image/Parallax would go here */}
            <div className="absolute inset-0 bg-black/50 z-0 bg-[url('https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop')] bg-cover bg-center opacity-20" />

            <div className="relative z-10 max-w-4xl text-center" ref={textRef}>
                <h2 className="font-ritual text-4xl md:text-6xl text-brand-gold mb-8">
                    Mar Baselios Christian College
                </h2>
                <h3 className="font-sans text-xl md:text-2xl text-white mb-6 tracking-widest">
                    PEERMADE
                </h3>
                <p className="font-sans text-lg md:text-xl text-gray-300 leading-relaxed">
                    Nestled in the misty hills of Peermade, MBCCET stands as a beacon of
                    excellence. Where tradition meets technology, and where the spirit of
                    Thandava comes alive.
                </p>
            </div>
        </section>
    );
}
