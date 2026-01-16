"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Loader({ onComplete }: { onComplete: () => void }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const subtextRef = useRef<HTMLParagraphElement>(null);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.to(containerRef.current, {
                    yPercent: -100,
                    duration: 1,
                    ease: "power2.inOut",
                    onComplete,
                });
            },
        });

        // Simulate loading progress
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + Math.floor(Math.random() * 5) + 1;
            });
        }, 50);

        tl.to(textRef.current, {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
        })
            .to(
                subtextRef.current,
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out",
                },
                "-=0.5"
            )
            .to({}, { duration: 2 }); // Wait for a bit

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-black text-brand-gold"
        >
            <div className="relative z-10 text-center">
                <h1
                    ref={textRef}
                    className="font-ritual text-4xl md:text-6xl lg:text-8xl opacity-0 translate-y-10"
                >
                    THANDAVA 2026
                </h1>
                <p
                    ref={subtextRef}
                    className="mt-4 font-sans text-sm md:text-lg tracking-[0.3em] text-brand-red opacity-0 translate-y-5"
                >
                    INVOKING THE SPIRIT...
                </p>
            </div>

            <div className="absolute bottom-10 left-0 w-full px-10">
                <div className="h-1 w-full bg-brand-charcoal overflow-hidden rounded-full">
                    <div
                        className="h-full bg-brand-red transition-all duration-75 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
                <p className="mt-2 text-right font-mono text-xs text-brand-gold">
                    {Math.min(progress, 100)}%
                </p>
            </div>

            {/* Background effects can be added here (smoke, particles) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,0,0,0.1)_0%,rgba(0,0,0,1)_100%)] pointer-events-none" />
        </div>
    );
}
