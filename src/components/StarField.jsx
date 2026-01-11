import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function StarField() {
    const mountRef = useRef(null);

    useEffect(() => {
        // Scene setup
        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(
            75, // FOV - wide angle for panoramic effect
            window.innerWidth / window.innerHeight,
            0.1, // near
            1000 // far
        );
        camera.position.z = 5;

        const renderer = new THREE.WebGLRenderer({
            alpha: true,
            antialias: true
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(window.devicePixelRatio);
        mountRef.current.appendChild(renderer.domElement);

        // Creating the dots (stars)
        const starCount = 40000;
        const geometry = new THREE.BufferGeometry();
        const positions = [];
        const velocities = [];

        for (let i = 0; i < starCount; i++) {
            // Random positions - all at same depth
            const x = (Math.random() - 0.5) * 100;
            const y = (Math.random() - 0.5) * 100;
            const z = 0; // All stars at same depth

            positions.push(x, y, z);
            velocities.push(Math.random() * 0.5 + 0.3); // Varying speeds
        }

        geometry.setAttribute(
            'position',
            new THREE.Float32BufferAttribute(positions, 3)
        );

        // Create a circular texture for stars
        const canvas = document.createElement('canvas');
        canvas.width = 32;
        canvas.height = 32;
        const ctx = canvas.getContext('2d');
        const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 32, 32);

        const texture = new THREE.CanvasTexture(canvas);

        // Efficient rendering with PointsMaterial
        const material = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 2.4,
            map: texture,
            transparent: true,
            opacity: 1.9,
            sizeAttenuation: false, // All stars same size
            blending: THREE.AdditiveBlending
        });

        const stars = new THREE.Points(geometry, material);
        scene.add(stars);

        // Motion - constant translation
        const animate = () => {
            requestAnimationFrame(animate);

            const positions = stars.geometry.attributes.position.array;

            for (let i = 0; i < positions.length; i += 3) {
                // Move right to left
                positions[i] -= 0.01;

                // Continuous loop - recycle when exiting left
                if (positions[i] < -50) {
                    positions[i] = 50;
                }
            }

            stars.geometry.attributes.position.needsUpdate = true;
            renderer.render(scene, camera);
        };

        animate();

        // Handle window resize
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
            mountRef.current?.removeChild(renderer.domElement);
            geometry.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, []);

    return (
        <div
            ref={mountRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: -1,
                pointerEvents: 'none'
            }}
        />
    );
}
