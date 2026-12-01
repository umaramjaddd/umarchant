"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useStorefrontTheme } from "./ThemeProvider";

/**
 * Kinetic Textile & Obsidian Studio 3D Hero Scene.
 * Renders a solid-shaded undulating satin fabric wave, interlocking glossy obsidian &
 * brushed-platinum rings, and floating studio spheres with crisp directional highlights.
 */
export default function Hero3DScene() {
  const containerRef = useRef(null);
  const { isDark } = useStorefrontTheme();
  const matsRef = useRef(null);

  useEffect(() => {
    const m = matsRef.current;
    if (!m) return;

    if (isDark) {
      m.silkMat.color.setHex(0x18181b);
      m.silkMat.emissive.setHex(0x09090b);
      m.ringDarkMat.color.setHex(0xe4e4e7);
      m.ringAccentMat.color.setHex(0x27272a);
      m.orbMat.color.setHex(0xffffff);
      m.particleMat.color.setHex(0xffffff);
      m.particleMat.opacity = 0.45;
      m.ambientLight.intensity = 0.9;
    } else {
      m.silkMat.color.setHex(0xe4e4e7);
      m.silkMat.emissive.setHex(0xd4d4d8);
      m.ringDarkMat.color.setHex(0x09090b);
      m.ringAccentMat.color.setHex(0x52525b);
      m.orbMat.color.setHex(0x000000);
      m.particleMat.color.setHex(0x000000);
      m.particleMat.opacity = 0.35;
      m.ambientLight.intensity = 1.35;
    }
  }, [isDark]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    let renderer;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.3, 8.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // High-Contrast Studio Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.9 : 1.35);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 3.8);
      keyLight.position.set(6, 8, 6);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xd4d4d8, 2.2);
      fillLight.position.set(-7, 2, 4);
      scene.add(fillLight);

      const rimLight = new THREE.PointLight(0xffffff, 24, 24);
      rimLight.position.set(2, -3, 5);
      scene.add(rimLight);

      // 1. Solid-Shaded Undulating 3D Satin Textile Wave (Lower Stage)
      const silkGeo = new THREE.PlaneGeometry(24, 10, 64, 28);
      const silkPos = silkGeo.attributes.position;
      const baseZ = new Float32Array(silkPos.count);
      for (let i = 0; i < silkPos.count; i++) {
        baseZ[i] = silkPos.getZ(i);
      }

      const silkMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x18181b : 0xe4e4e7,
        emissive: isDark ? 0x09090b : 0xd4d4d8,
        emissiveIntensity: 0.2,
        metalness: 0.35,
        roughness: 0.32,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.72,
      });

      const silkMesh = new THREE.Mesh(silkGeo, silkMat);
      silkMesh.rotation.x = -Math.PI * 0.41;
      silkMesh.position.set(0, -2.15, -1.6);
      scene.add(silkMesh);

      // 2. Bold Sculpted Obsidian & Brushed-Chrome Interlocking Rings (Right Stage)
      const sculptureGroup = new THREE.Group();
      const updatePlacement = (w) => {
        sculptureGroup.position.x = w >= 1024 ? 1.85 : 0;
        sculptureGroup.position.y = 0.15;
        sculptureGroup.scale.setScalar(w >= 1024 ? 1.05 : 0.75);
      };
      updatePlacement(width);
      scene.add(sculptureGroup);

      const ringDarkMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0xe4e4e7 : 0x09090b,
        metalness: 0.88,
        roughness: 0.16,
      });

      const ringAccentMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x27272a : 0x52525b,
        metalness: 0.82,
        roughness: 0.22,
      });

      const mainRingGeo = new THREE.TorusGeometry(2.15, 0.055, 28, 120);
      const mainRing = new THREE.Mesh(mainRingGeo, ringDarkMat);
      mainRing.rotation.x = Math.PI * 0.32;
      mainRing.rotation.y = Math.PI * 0.18;
      sculptureGroup.add(mainRing);

      const secondRingGeo = new THREE.TorusGeometry(1.65, 0.04, 24, 100);
      const secondRing = new THREE.Mesh(secondRingGeo, ringAccentMat);
      secondRing.rotation.x = -Math.PI * 0.28;
      secondRing.rotation.z = Math.PI * 0.24;
      sculptureGroup.add(secondRing);

      const thirdRingGeo = new THREE.TorusGeometry(2.65, 0.025, 20, 120);
      const thirdRing = new THREE.Mesh(thirdRingGeo, ringDarkMat);
      thirdRing.rotation.y = Math.PI * 0.44;
      sculptureGroup.add(thirdRing);

      // 3. Sculpted Floating Obsidian Pearls / Orbs
      const orbMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0xffffff : 0x000000,
        metalness: 0.92,
        roughness: 0.1,
      });

      const orbGeoLg = new THREE.SphereGeometry(0.18, 32, 32);
      const orbGeoSm = new THREE.SphereGeometry(0.1, 24, 24);

      const orb1 = new THREE.Mesh(orbGeoLg, orbMat);
      orb1.position.set(2.15, 0, 0);
      mainRing.add(orb1);

      const orb2 = new THREE.Mesh(orbGeoSm, orbMat);
      orb2.position.set(-2.15, 0, 0);
      mainRing.add(orb2);

      const orb3 = new THREE.Mesh(orbGeoSm, orbMat);
      orb3.position.set(0, 1.65, 0);
      secondRing.add(orb3);

      // 4. Crisp Floating Geometric Particles
      const particleCount = 110;
      const pPositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        pPositions[i * 3] = (Math.random() - 0.5) * 14;
        pPositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        pPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: isDark ? 0xffffff : 0x000000,
        size: 0.042,
        transparent: true,
        opacity: isDark ? 0.45 : 0.35,
        sizeAttenuation: true,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      matsRef.current = {
        silkMat,
        ringDarkMat,
        ringAccentMat,
        orbMat,
        particleMat,
        ambientLight,
      };

      const targetPointer = { x: 0, y: 0 };
      const currentPointer = { x: 0, y: 0 };

      const handlePointerMove = (e) => {
        const rect = container.getBoundingClientRect();
        targetPointer.x = ((e.clientX - rect.left) / (rect.width || 1)) * 2 - 1;
        targetPointer.y = -(((e.clientY - rect.top) / (rect.height || 1)) * 2 - 1);
      };

      window.addEventListener("pointermove", handlePointerMove, { passive: true });

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        updatePlacement(w);
      };

      window.addEventListener("resize", handleResize);

      const clock = new THREE.Clock();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        currentPointer.x += (targetPointer.x - currentPointer.x) * 0.05;
        currentPointer.y += (targetPointer.y - currentPointer.y) * 0.05;

        // Smooth organic wave ripple in shaded 3D satin fabric
        for (let i = 0; i < silkPos.count; i++) {
          const x = silkPos.getX(i);
          const y = silkPos.getY(i);
          const ripple =
            Math.sin(x * 0.45 + t * 0.9) * 0.35 +
            Math.cos(y * 0.55 + t * 0.7) * 0.25;
          silkPos.setZ(i, baseZ[i] + ripple);
        }
        silkPos.needsUpdate = true;
        silkGeo.computeVertexNormals();

        // Kinetic rings motion
        mainRing.rotation.z = t * 0.22;
        mainRing.rotation.y = Math.PI * 0.18 + currentPointer.x * 0.28;
        mainRing.rotation.x = Math.PI * 0.32 + currentPointer.y * 0.2;

        secondRing.rotation.z = -t * 0.19;
        secondRing.rotation.x = -Math.PI * 0.28 + currentPointer.y * 0.25;

        thirdRing.rotation.x = t * 0.12;
        thirdRing.rotation.y = Math.PI * 0.44 - currentPointer.x * 0.18;

        sculptureGroup.position.y = 0.15 + Math.sin(t * 0.85) * 0.14;
        particles.rotation.y = t * 0.02 + currentPointer.x * 0.06;

        camera.position.x = currentPointer.x * 0.28;
        camera.position.y = 0.3 + currentPointer.y * 0.18;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("resize", handleResize);
        matsRef.current = null;
        silkGeo.dispose();
        silkMat.dispose();
        mainRingGeo.dispose();
        secondRingGeo.dispose();
        thirdRingGeo.dispose();
        orbGeoLg.dispose();
        orbGeoSm.dispose();
        ringDarkMat.dispose();
        ringAccentMat.dispose();
        orbMat.dispose();
        particleGeo.dispose();
        particleMat.dispose();
        renderer.dispose();
      };
    } catch (err) {
      console.warn("WebGL fallback triggered:", err);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-95"
    />
  );
}
