"use client";

import { useFrame } from "@react-three/fiber";
import { Image, Float, ScrollControls, useScroll } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Card({ url, position, rotation, scale = 1.5 }: { url: string; position: [number, number, number]; rotation: [number, number, number]; scale?: number }) {
    const ref = useRef<THREE.Group>(null);
    const scroll = useScroll();

    useFrame((state, delta) => {
        if (ref.current) {
            // Subtle floating movement mixed with scroll interaction
            // ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.1;

            // Rotate cards slightly based on mouse position for interactivity
            const x = state.pointer.x;
            const y = state.pointer.y;
            ref.current.rotation.y = rotation[1] + x * 0.1;
            ref.current.rotation.x = rotation[0] - y * 0.1;
        }
    });

    return (
        <group ref={ref} position={position} rotation={rotation} scale={scale}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                <Image url={url} transparent opacity={0.9} side={THREE.DoubleSide}>
                    <planeGeometry />
                </Image>
            </Float>
        </group>
    );
}

export default function TheyyamGallery() {
    return (
        <group>
            {/* Central main image */}
            <Card url="/images/theyyam/theyyam-1.jpg" position={[0, 0, 0]} rotation={[0, 0, 0]} scale={3} />

            {/* Surrounding floating images */}
            <Card url="/images/theyyam/theyyam-2.jpg" position={[-4, 1, -2]} rotation={[0, 0.5, 0]} scale={2} />
            <Card url="/images/theyyam/theyyam-3.jpg" position={[4, -1, -2]} rotation={[0, -0.5, 0]} scale={2} />
            <Card url="/images/theyyam/theyyam-4.png" position={[0, 2.5, -3]} rotation={[0.2, 0, 0]} scale={2.5} />

            {/* Additional decorative elements or duplicates for depth */}
            <Card url="/images/theyyam/theyyam-1.jpg" position={[-3, -2, -4]} rotation={[-0.2, 0.4, -0.1]} scale={1.5} />
            <Card url="/images/theyyam/theyyam-2.jpg" position={[3, 2, -4]} rotation={[0.2, -0.4, 0.1]} scale={1.5} />
        </group>
    );
}
