'use client';

import { Line } from '@react-three/drei';
import { TimelineNode as TimelineNodeType } from '@/types/portfolio';
import * as THREE from 'three';

interface TimelinePathProps {
    nodes: TimelineNodeType[];
}

interface TrackProps {
    points: THREE.Vector3[];
    color: string;
    glowColor: string;
    dotColor: string;
}

function Track({ points, color, glowColor, dotColor }: TrackProps) {
    if (points.length < 2) return null;
    const curve = new THREE.CatmullRomCurve3(points);
    const curvePoints = curve.getPoints(100);

    return (
        <>
            {/* Core line */}
            <Line points={curvePoints} color={color} lineWidth={1.5} transparent opacity={0.6} dashed={false} />
            {/* Outer glow */}
            <Line points={curvePoints} color={glowColor} lineWidth={5} transparent opacity={0.1} dashed={false} />
            {/* Particle dots */}
            {curvePoints
                .filter((_, i) => i % 10 === 0)
                .map((pt, i) => (
                    <mesh key={i} position={pt}>
                        <sphereGeometry args={[0.022, 8, 8]} />
                        <meshBasicMaterial color={dotColor} transparent opacity={0.65} />
                    </mesh>
                ))}
        </>
    );
}

export default function TimelinePath({ nodes }: TimelinePathProps) {
    const expNodes = nodes.filter((n) => n.type === 'experience');
    const projNodes = nodes.filter((n) => n.type === 'project');

    const expPoints = expNodes.map((n) => new THREE.Vector3(...n.coordinates));
    const projPoints = projNodes.map((n) => new THREE.Vector3(...n.coordinates));

    return (
        <>
            {/* ── Experience track  — violet / purple ── */}
            <Track
                points={expPoints}
                color="#7c3aed"
                glowColor="#a78bfa"
                dotColor="#c4b5fd"
            />

            {/* ── Project track — cyan / teal ── */}
            <Track
                points={projPoints}
                color="#0891b2"
                glowColor="#06b6d4"
                dotColor="#67e8f9"
            />
        </>
    );
}
