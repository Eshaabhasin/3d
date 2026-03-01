'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const STAR_COUNT = 1800;

export default function StarField() {
    const meshRef = useRef<THREE.Points>(null!);

    const [positions, sizes] = useMemo(() => {
        const pos = new Float32Array(STAR_COUNT * 3);
        const sz = new Float32Array(STAR_COUNT);
        for (let i = 0; i < STAR_COUNT; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 120;
            pos[i * 3 + 1] = (Math.random() - 0.5) * 60;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 80 - 20;
            sz[i] = Math.random() * 1.5 + 0.3;
        }
        return [pos, sz];
    }, []);

    useFrame((state) => {
        if (!meshRef.current) return;
        meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.01;
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
                <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
            </bufferGeometry>
            <pointsMaterial
                color="#c4b5fd"
                size={0.06}
                sizeAttenuation
                transparent
                opacity={0.65}
                fog={false}
            />
        </points>
    );
}
