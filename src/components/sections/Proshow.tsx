"use client";

export default function Proshow() {
    return (
        <section className="relative min-h-screen bg-brand-charcoal flex items-center justify-center overflow-hidden">
            {/* Neon Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900 to-blue-900 opacity-20 z-0"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,255,0.2),transparent_70%)] z-0 mix-blend-overlay"></div>

            <div className="relative z-10 text-center">
                <h2 className="font-ritual text-6xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-[0_0_10px_rgba(255,0,255,0.5)] transform -rotate-6">
                    PROSHOW
                </h2>
                <p className="mt-8 text-2xl font-sans text-white tracking-widest uppercase">
                    A Power-Packed Experience
                </p>
            </div>
        </section>
    );
}
