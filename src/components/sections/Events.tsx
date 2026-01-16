"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const EVENTS = [
    { id: 1, name: "Nritha", category: "Dance", tagline: "Rythm of the Soul" },
    { id: 2, name: "Voice of Thandava", category: "Music", tagline: "Echoes of Divinity" },
    { id: 3, name: "Canvas", category: "Art", tagline: "Painted Dreams" },
    { id: 4, name: "Short Film", category: "Cinema", tagline: "Frames of Life" },
    { id: 5, name: "Photography", category: "Visuals", tagline: "Frozen Moments" },
    { id: 6, name: "Debate", category: "Literary", tagline: "War of Words" },
    { id: 7, name: "Gaming", category: "Tech", tagline: "Virtual Realms" },
    { id: 8, name: "Coding", category: "Tech", tagline: "Logic & Code" },
    { id: 9, name: "Treasure Hunt", category: "Fun", tagline: "Seek & Find" },
    { id: 10, name: "Fashion Show", category: "Lifestyle", tagline: "Walk of Fame" },
    { id: 11, name: "Quiz", category: "Knowledge", tagline: "Battle of Brains" },
    { id: 12, name: "Spot Choreography", category: "Dance", tagline: "Instant Moves" },
];

export default function Events() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cards = gsap.utils.toArray<HTMLElement>(".event-card");

        gsap.to(cards, {
            xPercent: -100 * (cards.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                pin: true,
                scrub: 1,
                snap: 1 / (cards.length - 1),
                end: () => "+=" + (containerRef.current?.offsetWidth || 0),
            },
        });
    }, []);

    return (
        <section ref={containerRef} id="events" className="relative h-screen bg-brand-black overflow-hidden flex items-center">
            <div className="absolute top-10 left-10 z-10">
                <h2 className="font-ritual text-5xl text-brand-gold">EVENTS</h2>
            </div>

            <div ref={cardsRef} className="flex space-x-10 px-20">
                {EVENTS.map((event) => (
                    <div
                        key={event.id}
                        className="event-card relative flex-shrink-0 w-80 h-[28rem] bg-brand-charcoal border border-brand-red rounded-xl overflow-hidden transform transition-transform duration-500 hover:scale-105 group"
                    >
                        {/* 3D/Hover Effect Wrapper */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-80 z-0"></div>

                        <div className="relative z-10 h-full flex flex-col justify-end p-6">
                            <span className="text-brand-orange text-sm font-mono mb-2 uppercase tracking-wider">{event.category}</span>
                            <h3 className="font-ritual text-3xl text-white mb-2 group-hover:text-brand-gold transition-colors">{event.name}</h3>
                            <p className="font-sans text-gray-400 text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                                {event.tagline}
                            </p>
                            <button className="mt-6 w-full py-2 border border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-black transition-colors uppercase text-xs tracking-widest">
                                View Details
                            </button>
                        </div>

                        {/* Decorative Background for Card */}
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <span className="font-ritual text-6xl text-white">{String(event.id).padStart(2, '0')}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
