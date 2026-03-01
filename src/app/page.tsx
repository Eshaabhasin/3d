'use client';

import { Suspense, useState, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

import { TimelineNode as TimelineNodeType } from '@/types/portfolio';

import TimelineNode from '@/components/canvas/TimelineNode';
import TimelinePath from '@/components/canvas/TimelinePath';
import CameraRig from '@/components/canvas/CameraRig';
import StarField from '@/components/canvas/StarField';
import HUD from '@/components/dom/HUD';
import OnboardingScreen from '@/components/dom/OnboardingScreen';

export default function Home() {
  // null → show onboarding; array → show 3D engine
  const [nodes, setNodes] = useState<TimelineNodeType[] | null>(null);
  const [activeNode, setActiveNode] = useState<TimelineNodeType | null>(null);

  const handleLaunch = useCallback((userNodes: TimelineNodeType[]) => {
    setNodes(userNodes);
  }, []);

  const handleNodeClick = useCallback(
    (coordinates: [number, number, number]) => {
      if (!nodes) return;
      const found = nodes.find(
        (n) =>
          n.coordinates[0] === coordinates[0] &&
          n.coordinates[1] === coordinates[1] &&
          n.coordinates[2] === coordinates[2]
      );
      setActiveNode(found ?? null);
    },
    [nodes]
  );

  const handleReset = useCallback(() => {
    setActiveNode(null);
  }, []);

  const activeIndex =
    activeNode && nodes ? nodes.findIndex((n) => n.id === activeNode.id) : null;

  // ── Onboarding gate ────────────────────────────────────
  if (!nodes) {
    return <OnboardingScreen onLaunch={handleLaunch} />;
  }

  // ── 3D Engine ──────────────────────────────────────────
  return (
    <main id="main-canvas-container" className="main-wrapper">
      {/* ── 3D Canvas Layer ── */}
      <Canvas
        id="three-canvas"
        shadows
        camera={{ position: [2, 3, 8], fov: 60, near: 0.1, far: 300 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.1,
        }}
        onPointerMissed={handleReset}
        className="canvas-layer"
      >
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[10, 15, 10]}
          intensity={1.4}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-far={80}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
        />
        <pointLight position={[-10, -5, -15]} color="#8b5cf6" intensity={3} />
        <pointLight position={[12, 5, -20]} color="#06b6d4" intensity={2} />

        {/* Fog for depth */}
        <fog attach="fog" args={['#050712', 18, 65]} />

        {/* Environment for reflections */}
        <Environment preset="night" />

        {/* Background stars */}
        <StarField />

        {/* Connecting path */}
        <Suspense fallback={null}>
          <TimelinePath nodes={nodes} />
        </Suspense>

        {/* Timeline nodes */}
        <Suspense fallback={null}>
          {nodes.map((node) => (
            <TimelineNode
              key={node.id}
              node={node}
              isActive={activeNode?.id === node.id}
              onClick={handleNodeClick}
            />
          ))}
        </Suspense>

        {/* Camera rig — smoothly flies to active node */}
        <CameraRig
          activeCoordinates={activeNode ? activeNode.coordinates as [number, number, number] : null}
        />

        {/* Orbit controls — disabled when flying to a node */}
        <OrbitControls
          enabled={activeNode === null}
          enablePan={false}
          minDistance={3}
          maxDistance={28}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 1.6}
          target={[2, 0, -8]}
          makeDefault
        />
      </Canvas>

      {/* ── 2D DOM HUD Layer ── */}
      <HUD
        activeNode={activeNode}
        totalNodes={nodes.length}
        activeIndex={activeIndex}
        onReset={handleReset}
      />
    </main>
  );
}
