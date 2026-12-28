/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const WeddingMandapScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 2, 12);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xfff3e0, 1.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffd700, 2, 50);
    pointLight.position.set(0, 8, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xc4a46a, 1.5, 50);
    pointLight2.position.set(0, -5, 5);
    scene.add(pointLight2);

    // Create Mandap Arch Structure (Procedural 3D Golden Pillars & Arch)
    const mandapGroup = new THREE.Group();

    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0xc4a46a,
      metalness: 0.8,
      roughness: 0.2,
    });

    const roofMat = new THREE.MeshStandardMaterial({
      color: 0x641F32,
      roughness: 0.4,
    });

    // Left Pillar
    const pillarGeo = new THREE.CylinderGeometry(0.3, 0.4, 7, 16);
    const leftPillar = new THREE.Mesh(pillarGeo, pillarMat);
    leftPillar.position.set(-5, 0, 0);
    mandapGroup.add(leftPillar);

    // Right Pillar
    const rightPillar = new THREE.Mesh(pillarGeo, pillarMat);
    rightPillar.position.set(5, 0, 0);
    mandapGroup.add(rightPillar);

    // Top Arch Beam
    const beamGeo = new THREE.BoxGeometry(11, 0.5, 0.8);
    const topBeam = new THREE.Mesh(beamGeo, pillarMat);
    topBeam.position.set(0, 3.6, 0);
    mandapGroup.add(topBeam);

    // Dome / Roof ornament
    const roofGeo = new THREE.ConeGeometry(3.5, 2, 4);
    const roof = new THREE.Mesh(roofGeo, roofMat);
    roof.position.set(0, 5, 0);
    roof.rotation.y = Math.PI / 4;
    mandapGroup.add(roof);

    scene.add(mandapGroup);

    // Floating Petals / Particles
    const petalCount = 150;
    const petalGeo = new THREE.PlaneGeometry(0.2, 0.3);
    const petalMat = new THREE.MeshBasicMaterial({
      color: 0xe8927c,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.8,
    });

    const petalsGroup = new THREE.Group();
    const petalMeshes: THREE.Mesh[] = [];

    for (let i = 0; i < petalCount; i++) {
      const mesh = new THREE.Mesh(petalGeo, petalMat);
      mesh.position.set(
        (Math.random() - 0.5) * 16,
        Math.random() * 10 - 5,
        (Math.random() - 0.5) * 10
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      petalsGroup.add(mesh);
      petalMeshes.push(mesh);
    }
    scene.add(petalsGroup);

    // Mouse movement interaction
    let mouseX = 0;
    let mouseY = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Gentle rotation of mandap
      mandapGroup.rotation.y = Math.sin(elapsedTime * 0.3) * 0.15 + mouseX;
      mandapGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.1 - mouseY * 0.5;

      // Animate petals falling gently
      petalMeshes.forEach((mesh, idx) => {
        mesh.position.y -= 0.02;
        mesh.rotation.x += 0.01;
        mesh.rotation.y += 0.015;

        if (mesh.position.y < -6) {
          mesh.position.y = 6;
          mesh.position.x = (Math.random() - 0.5) * 16;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};
