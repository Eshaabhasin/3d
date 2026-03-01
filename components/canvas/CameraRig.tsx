'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import * as easing from 'maath/easing';

interface CameraRigProps {
    activeCoordinates: [number, number, number] | null;
}

// Default overview camera position
const HOME_POSITION = new THREE.Vector3(2, 3, 8);
const HOME_LOOK_AT = new THREE.Vector3(2, 0, -10);

export default function CameraRig({ activeCoordinates }: CameraRigProps) {
    const { camera } = useThree();
    const lookAtRef = useRef(new THREE.Vector3(...HOME_LOOK_AT));

    useFrame((_, delta) => {
        let targetPos: THREE.Vector3;
        let targetLookAt: THREE.Vector3;

        if (activeCoordinates) {
            const [x, y, z] = activeCoordinates;
            // Offset: stay in front of the node (toward viewer along Z) so we never clip inside
            targetPos = new THREE.Vector3(x + 0.5, y + 0.8, z + 5.5);
            targetLookAt = new THREE.Vector3(x, y, z);
        } else {
            targetPos = HOME_POSITION.clone();
            targetLookAt = HOME_LOOK_AT.clone();
        }

        // Smoothly interpolate camera position using maath easing
        easing.damp3(camera.position, targetPos, 0.6, delta);

        // Smoothly interpolate lookAt
        easing.damp3(lookAtRef.current, targetLookAt, 0.6, delta);
        camera.lookAt(lookAtRef.current);
    });

    return null;
}
