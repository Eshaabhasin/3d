'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { TimelineNode as TimelineNodeType } from '@/types/portfolio';

interface TimelineNodeProps {
    node: TimelineNodeType;
    isActive: boolean;
    onClick: (coordinates: [number, number, number]) => void;
}

export default function TimelineNode({ node, isActive, onClick }: TimelineNodeProps) {
    const meshRef = useRef<THREE.Mesh>(null!);
    const [hovered, setHovered] = useState(false);

    // Animate float + pulse
    useFrame((state) => {
        if (!meshRef.current) return;
        const t = state.clock.getElapsedTime();
        meshRef.current.position.y =
            node.coordinates[1] + Math.sin(t * 0.8 + node.coordinates[0]) * 0.15;

        // Scale pulse when active
        const targetScale = isActive ? 1.35 : hovered ? 1.15 : 1.0;
        meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
    });

    const isExperience = node.type === 'experience';

    const tagColors: Record<string, string> = {
        Cybersecurity: '#f97316',
        Architecture: '#8b5cf6',
        'Machine Learning': '#06b6d4',
        'Next.js': '#ffffff',
        'UI/UX': '#ec4899',
        Figma: '#a78bfa',
        Security: '#f97316',
        'Data Analytics': '#34d399',
        'Time-Series': '#fbbf24',
        Python: '#60a5fa',
        default: '#6b7280',
    };

    return (
        <group position={node.coordinates}>
            <mesh
                ref={meshRef}
                onClick={(e) => {
                    e.stopPropagation();
                    onClick(node.coordinates);
                }}
                onPointerOver={(e) => {
                    e.stopPropagation();
                    setHovered(true);
                    document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                    setHovered(false);
                    document.body.style.cursor = 'auto';
                }}
                castShadow
            >
                {isExperience ? (
                    <sphereGeometry args={[0.55, 64, 64]} />
                ) : (
                    <boxGeometry args={[0.85, 0.85, 0.85]} />
                )}

                {isExperience ? (
                    <MeshDistortMaterial
                        color={isActive ? '#7c3aed' : hovered ? '#8b5cf6' : '#4f46e5'}
                        distort={hovered ? 0.45 : 0.25}
                        speed={2}
                        roughness={0}
                        metalness={0.1}
                        transparent
                        opacity={0.88}
                    />
                ) : (
                    <meshStandardMaterial
                        color={isActive ? '#0891b2' : hovered ? '#06b6d4' : '#0e7490'}
                        metalness={0.85}
                        roughness={0.1}
                        envMapIntensity={1.5}
                    />
                )}
            </mesh>

            {/* Glow ring when active */}
            {isActive && (
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.85, 0.04, 16, 100]} />
                    <meshBasicMaterial color="#a78bfa" transparent opacity={0.8} />
                </mesh>
            )}

            {/* Hover tooltip */}
            {(hovered || isActive) && (
                <Html
                    distanceFactor={12}
                    position={[0, isExperience ? 1.1 : 1.2, 0]}
                    center
                    style={{ pointerEvents: 'none' }}
                >
                    <div className="tooltip-card">
                        <div className="tooltip-header">
                            <span className={`tooltip-type-badge ${isExperience ? 'badge-exp' : 'badge-proj'}`}>
                                {isExperience ? '◆ Experience' : '▣ Project'}
                            </span>
                            <span className="tooltip-org">{node.organization}</span>
                        </div>
                        <h3 className="tooltip-title">{node.title}</h3>
                        <p className="tooltip-desc">{node.description}</p>
                        <div className="tooltip-tags">
                            {node.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="tooltip-tag"
                                    style={{ borderColor: tagColors[tag] ?? tagColors.default, color: tagColors[tag] ?? tagColors.default }}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                        {!isActive && <p className="tooltip-hint">Click to fly here →</p>}
                    </div>
                </Html>
            )}
        </group>
    );
}
