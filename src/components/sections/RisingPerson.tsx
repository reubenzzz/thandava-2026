"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function RisingPerson() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top center",
                end: "bottom center",
                scrub: true,
            },
        });

        tl.fromTo(textRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0 });
    }, []);

    return (
        <section ref={containerRef} className="relative h-screen bg-brand-black flex items-center justify-center overflow-hidden">
            {/* Silhouette Placeholder */}
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-gray-900 to-transparent flex justify-center items-end">
                <div className="w-64 h-96 bg-black rounded-t-full blur-sm opacity-80 mb-[-50px]"></div>
            </div>

            <div className="relative z-10 text-center">
                <h2 ref={textRef} className="font-ritual text-4xl md:text-6xl text-brand-red mb-4 shadow-black drop-shadow-md">
                    A SACRED GUEST RISES
                </h2>
            </div>
        </section>
    );
}
