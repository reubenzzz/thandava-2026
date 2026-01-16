"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutFest() {
    const containerRef = useRef<HTMLDivElement>(null);
    const maskRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.to(maskRef.current, {
            y: -50,
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
        });
    }, []);

    return (
        <section
            id="about-fest"
            ref={containerRef}
            className="relative min-h-screen flex flex-col items-center justify-center bg-black py-20"
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,0,0,0.2)_0%,rgba(0,0,0,1)_70%)]" />

            <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div className="text-left space-y-6">
                    <h2 className="font-ritual text-5xl md:text-7xl text-brand-red mb-4">
                        THE RITUAL
                    </h2>
                    <h3 className="font-sans text-2xl text-brand-gold tracking-widest uppercase">
                        Bhagavathi Theyyam
                    </h3>
                    <p className="font-sans text-lg text-gray-400 leading-loose max-w-lg">
                        Thandava '26 draws its soul from the fierce and divine Bhagavathi Theyyam.
                        It is not just a festival; it is an invocation of energy, art, and
                        tradition. A celebration of the raw, the powerful, and the divine.
                    </p>
                </div>

                {/* Animated Mask/Symbol */}
                <div ref={maskRef} className="flex justify-center items-center">
                    {/* CSS-only Abstract Mask Shape */}
                    <div className="w-64 h-64 md:w-96 md:h-96 border-4 border-brand-red rounded-full flex items-center justify-center relative shadow-[0_0_50px_rgba(138,28,28,0.5)]">
                        <div className="w-48 h-48 border-2 border-brand-gold rounded-full flex items-center justify-center animate-pulse">
                            <div className="w-4 h-4 bg-brand-orange rounded-full shadow-[0_0_20px_#ff5500]"></div>
                        </div>
                        {/* Decorative lines */}
                        <div className="absolute w-full h-1 bg-brand-charcoal rotate-45"></div>
                        <div className="absolute w-full h-1 bg-brand-charcoal -rotate-45"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
