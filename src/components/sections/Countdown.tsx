"use client";

import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2026-02-19T00:00:00");

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export default function Countdown() {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const difference = +TARGET_DATE - +new Date();
            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                });
            }
        };

        const timer = setInterval(calculateTimeLeft, 1000);
        calculateTimeLeft();

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen flex flex-col items-center justify-center bg-brand-charcoal text-center overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-50 z-0"></div>

            <div className="relative z-10">
                <h2 className="font-ritual text-3xl md:text-5xl text-brand-red mb-12 tracking-widest animate-pulse">
                    THE RITUAL BEGINS IN
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16">
                    {Object.entries(timeLeft).map(([unit, value]) => (
                        <div key={unit} className="flex flex-col items-center">
                            <div className="relative group">
                                <span className="font-ritual text-6xl md:text-8xl text-brand-gold drop-shadow-[0_0_10px_rgba(255,85,0,0.8)] tabular-nums">
                                    {String(value).padStart(2, "0")}
                                </span>
                                {/* Fire effect overlay could go here */}
                                <div className="absolute inset-0 bg-brand-orange opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300 rounded-full"></div>
                            </div>
                            <span className="font-sans text-sm md:text-lg text-gray-400 uppercase tracking-[0.2em] mt-4">
                                {unit}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
