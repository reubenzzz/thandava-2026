"use client";

import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

import TheyyamGallery from "@/components/3d/TheyyamGallery";

// Placeholder 3D Component for Theyyam Face (Abstract Representation)
function RitualMask() {
    const meshRef = useRef<THREE.Group>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
            meshRef.current.rotation.z = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
        }
    });

    return (
        <group ref={meshRef}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
                {/* Main Face Shape */}
                <mesh position={[0, 0, 0]}>
                    <dodecahedronGeometry args={[2, 0]} />
                    <meshStandardMaterial color="#8a1c1c" roughness={0.3} metalness={0.8} wireframe={true} />
                </mesh>

                {/* Glowing Eyes */}
                <mesh position={[-0.8, 0.5, 1.5]}>
                    <sphereGeometry args={[0.2, 16, 16]} />
                    <meshStandardMaterial color="#ff5500" emissive="#ff5500" emissiveIntensity={2} />
                </mesh>
                <mesh position={[0.8, 0.5, 1.5]}>
                    <sphereGeometry args={[0.2, 16, 16]} />
                    <meshStandardMaterial color="#ff5500" emissive="#ff5500" emissiveIntensity={2} />
                </mesh>

                {/* Halo/Aura */}
                <mesh position={[0, 0, -1]}>
                    <torusGeometry args={[3, 0.1, 16, 100]} />
                    <meshStandardMaterial color="#d4af37" emissive="#d4af37" emissiveIntensity={1} />
                </mesh>
            </Float>
        </group>
    );
}

function FireParticles() {
    // Simple particle system can be added here
    return <Stars radius={50} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />;
}

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);
    const subtextRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true,
            },
        });

        // Staggered initial reveal
        const initialTl = gsap.timeline();
        initialTl.fromTo(textRef.current,
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, ease: "power3.out" }
        )
            .fromTo(subtextRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
                "-=1"
            );

        // Scroll parallax
        tl.to(textRef.current, { y: -200, opacity: 0 });
        tl.to(subtextRef.current, { y: -100, opacity: 0 }, "<");
    }, []);

    return (
        <div ref={containerRef} className="relative h-screen w-full overflow-hidden bg-brand-black">
            {/* 3D Scene */}
            <div className="absolute inset-0 z-1">
                <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} color="#ff5500" />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#8a1c1c" />
                    {/* <TheyyamGallery /> REMOVED as per user request */}
                    {/* <RitualMask /> KEEPING AS BACKUP IF NEEDED */}
                    {/* <FireParticles /> REMOVED as per user request */}
                </Canvas>
            </div>

            {/* Background Image - Bagavathi Theyyam */}
            <div className="absolute inset-0 z-0 select-none">
                <img
                    src="/images/theyyam-hero-bg.jpg"
                    alt="Bagavathi Theyyam Background"
                    className="h-full w-full object-cover object-top opacity-100 mix-blend-normal"
                />
                {/* Dark Overlay for better text visibility */}
                <div className="absolute inset-0 bg-black/50" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-black/90" />
            </div>

            {/* Overlay Content */}
            <div className="relative z-20 flex h-full flex-col items-center justify-end pb-32 md:pb-24 text-center pointer-events-none select-none">
                <h1 ref={textRef} className="font-ritual text-6xl md:text-8xl lg:text-9xl text-brand-gold drop-shadow-2xl tracking-wide">
                    THANDAVA 2026
                </h1>
                <p ref={subtextRef} className="mt-4 font-sans text-xl md:text-2xl text-white/90 tracking-[0.2em] uppercase font-bold text-shadow-sm">
                    ECHOES OF THE DIVINE
                </p>
            </div>

            {/* Bottom Gradient for smooth transition */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-brand-black to-transparent z-10" />
        </div>
    );
}
