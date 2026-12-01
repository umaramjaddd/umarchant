"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { useStorefrontTheme } from "./ThemeProvider";

/**
 * Interactive 360-Degree 3D Cloth-Simulated Hoodie Studio Scene.
 * Loads the optimized Draco GLB ("Drape Hoodie" by Marashe, CC-BY-4.0) locally from
 * /models/hoodie-drape.glb inside wrapping metallic orbital rings and a satin floor wave.
 */
export default function Hero3DScene({
  viewPreset = "front",
  colorway = "obsidian",
  onInteract = () => {},
}) {
  const containerRef = useRef(null);
  const { isDark } = useStorefrontTheme();
  const [modelLoaded, setModelLoaded] = useState(false);

  const stateRef = useRef({
    targetRotY: -Math.PI * 0.14,
    targetRotX: 0.04,
    isDragging: false,
    autoSpin: true,
    mats: null,
    hoodieMaterials: [],
  });

  // Smoothly spin between Front and Backside preset
  useEffect(() => {
    const s = stateRef.current;
    s.targetRotY = viewPreset === "back" ? Math.PI * 0.86 : -Math.PI * 0.14;
    s.targetRotX = 0.04;
  }, [viewPreset]);

  // Apply chosen colorway dynamically across hoodie cloth materials
  const applyColorway = (matsList, mode) => {
    matsList.forEach(({ mat, isLabel }) => {
      if (isLabel) return;
      if (mode === "charcoal") {
        mat.color.setHex(0x2e3038);
      } else if (mode === "bone") {
        mat.color.setHex(0xd4d4d8);
      } else {
        // Deep Heavyweight Obsidian Black
        mat.color.setHex(0x141518);
      }
      mat.needsUpdate = true;
    });
  };

  useEffect(() => {
    if (stateRef.current.hoodieMaterials.length > 0) {
      applyColorway(stateRef.current.hoodieMaterials, colorway);
    }
  }, [colorway]);

  // Adapt stage lighting & wave materials to White / Black site theme
  useEffect(() => {
    const m = stateRef.current.mats;
    if (!m) return;

    if (isDark) {
      m.silkMat.color.setHex(0x18181b);
      m.silkMat.emissive.setHex(0x09090b);
      m.ringDarkMat.color.setHex(0xe4e4e7);
      m.ringChromeMat.color.setHex(0x71717a);
      m.orbMat.color.setHex(0xffffff);
      m.particleMat.color.setHex(0xffffff);
      m.particleMat.opacity = 0.45;
      m.ambientLight.intensity = 1.45;
    } else {
      m.silkMat.color.setHex(0xc4c4ca);
      m.silkMat.emissive.setHex(0x9ca3af);
      m.ringDarkMat.color.setHex(0x09090b);
      m.ringChromeMat.color.setHex(0x52525b);
      m.orbMat.color.setHex(0x000000);
      m.particleMat.color.setHex(0x000000);
      m.particleMat.opacity = 0.28;
      m.ambientLight.intensity = 1.75;
    }
  }, [isDark]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId;
    let renderer;
    let disposed = false;

    try {
      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(0, 0.15, 7.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.28;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Studio Lighting tuned for crisp matte black cloth folds & rim separation
      const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 1.45 : 1.75);
      scene.add(ambientLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 3.8);
      keyLight.position.set(5, 7, 6);
      scene.add(keyLight);

      const rimLightLeft = new THREE.DirectionalLight(0xf4f4f5, 3.4);
      rimLightLeft.position.set(-7, 4, -3);
      scene.add(rimLightLeft);

      const rimLightRight = new THREE.PointLight(0xffffff, 28, 22);
      rimLightRight.position.set(4, 1, 5);
      scene.add(rimLightRight);

      const topBackRim = new THREE.DirectionalLight(0xffffff, 2.4);
      topBackRim.position.set(0, 6, -6);
      scene.add(topBackRim);

      // 1. Lower Diagonal Sculpted Satin Wave
      const silkGeo = new THREE.PlaneGeometry(24, 9, 68, 28);
      const silkPos = silkGeo.attributes.position;
      const baseZ = new Float32Array(silkPos.count);
      for (let i = 0; i < silkPos.count; i++) {
        baseZ[i] = silkPos.getZ(i);
      }

      const silkMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x18181b : 0xc4c4ca,
        emissive: isDark ? 0x09090b : 0x9ca3af,
        emissiveIntensity: 0.16,
        metalness: 0.3,
        roughness: 0.36,
        side: THREE.DoubleSide,
      });

      const silkMesh = new THREE.Mesh(silkGeo, silkMat);
      silkMesh.rotation.x = -Math.PI * 0.42;
      silkMesh.rotation.z = 0.08;
      silkMesh.position.set(1.2, -2.05, -1.4);
      scene.add(silkMesh);

      // 2. Hero Centerpiece Stage Group (Real 3D Hoodie + Wrapping Orbital Rings)
      const stageGroup = new THREE.Group();
      const updateStagePlacement = (w) => {
        stageGroup.position.x = w >= 1024 ? 1.55 : 0;
        stageGroup.position.y = w >= 1024 ? 0.02 : -1.08;
        stageGroup.scale.setScalar(w >= 1024 ? 1.05 : 0.74);
      };
      updateStagePlacement(width);
      scene.add(stageGroup);

      // Pivot group for 360° Hoodie rotation
      const hoodiePivot = new THREE.Group();
      stageGroup.add(hoodiePivot);

      // Load Real 3D Cloth-Simulated Hoodie GLB
      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath("/draco/");
      const gltfLoader = new GLTFLoader();
      gltfLoader.setDRACOLoader(dracoLoader);

      let loadedGltfScene = null;

      gltfLoader.load(
        "/models/hoodie-drape.glb",
        (gltf) => {
          if (disposed) return;
          const model = gltf.scene;
          loadedGltfScene = model;

          model.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(model);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);

          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const targetHeight = 2.68;
          const uniformScale = targetHeight / maxDim;

          model.scale.multiplyScalar(uniformScale);
          model.position.set(
            -center.x * uniformScale,
            -center.y * uniformScale,
            -center.z * uniformScale
          );

          const collectedMats = [];
          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;

              const materials = Array.isArray(child.material)
                ? child.material
                : [child.material];

              materials.forEach((mat) => {
                if (!mat) return;
                const matName = (mat.name || "").toLowerCase();
                const isLabel = matName.includes("label");

                if (!isLabel) {
                  // Deepen matte French Terry shading so cloth folds catch studio rim light cleanly
                  mat.roughness = 0.72;
                  mat.metalness = 0.08;
                  mat.side = THREE.DoubleSide;
                }
                collectedMats.push({ mat, isLabel });
              });
            }
          });

          stateRef.current.hoodieMaterials = collectedMats;
          applyColorway(collectedMats, colorway);

          hoodiePivot.add(model);
          setModelLoaded(true);
        },
        undefined,
        (err) => {
          console.error("Failed to load 3D hoodie model:", err);
        }
      );

      // Wrapping Studio Rings (intersecting front & back around the hoodie)
      const ringDarkMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0xe4e4e7 : 0x09090b,
        metalness: 0.9,
        roughness: 0.16,
      });

      const ringChromeMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0x71717a : 0x52525b,
        metalness: 0.88,
        roughness: 0.18,
      });

      const orbMat = new THREE.MeshStandardMaterial({
        color: isDark ? 0xffffff : 0x000000,
        metalness: 0.94,
        roughness: 0.1,
      });

      const ring1Geo = new THREE.TorusGeometry(1.78, 0.036, 24, 120);
      const ring1 = new THREE.Mesh(ring1Geo, ringDarkMat);
      ring1.rotation.x = Math.PI * 0.38;
      ring1.rotation.y = Math.PI * 0.22;
      stageGroup.add(ring1);

      const ring2Geo = new THREE.TorusGeometry(1.46, 0.026, 22, 100);
      const ring2 = new THREE.Mesh(ring2Geo, ringChromeMat);
      ring2.rotation.x = -Math.PI * 0.26;
      ring2.rotation.y = -Math.PI * 0.28;
      stageGroup.add(ring2);

      const ring3Geo = new THREE.TorusGeometry(2.05, 0.022, 18, 120);
      const ring3 = new THREE.Mesh(ring3Geo, ringDarkMat);
      ring3.rotation.x = Math.PI * 0.12;
      ring3.rotation.y = Math.PI * 0.44;
      stageGroup.add(ring3);

      // Orbiting Metallic Spheres
      const orbGeo = new THREE.SphereGeometry(0.085, 24, 24);
      const orb1 = new THREE.Mesh(orbGeo, orbMat);
      orb1.position.set(1.78, 0, 0);
      ring1.add(orb1);

      const orb2 = new THREE.Mesh(orbGeo, orbMat);
      orb2.position.set(-1.46, 0, 0);
      ring2.add(orb2);

      const orb3 = new THREE.Mesh(orbGeo, orbMat);
      orb3.position.set(0, -2.05, 0);
      ring3.add(orb3);

      // 3. Subtle Ambient Studio Dots
      const particleCount = 85;
      const pPos = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 14;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1;
      }
      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const particleMat = new THREE.PointsMaterial({
        color: isDark ? 0xffffff : 0x000000,
        size: 0.032,
        transparent: true,
        opacity: isDark ? 0.45 : 0.28,
        sizeAttenuation: true,
      });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      stateRef.current.mats = {
        silkMat,
        ringDarkMat,
        ringChromeMat,
        orbMat,
        particleMat,
        ambientLight,
      };

      // Interactive 360° Drag-to-Rotate Controls
      let lastX = 0;
      let lastY = 0;
      let currentRotY = stateRef.current.targetRotY;
      let currentRotX = stateRef.current.targetRotX;

      const onPointerDown = (e) => {
        stateRef.current.isDragging = true;
        stateRef.current.autoSpin = false;
        lastX = e.clientX;
        lastY = e.clientY;
        onInteract();
      };

      const onPointerMove = (e) => {
        if (!stateRef.current.isDragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;

        stateRef.current.targetRotY += dx * 0.012;
        stateRef.current.targetRotX = Math.max(
          -0.38,
          Math.min(0.45, stateRef.current.targetRotX + dy * 0.008)
        );
      };

      const onPointerUp = () => {
        stateRef.current.isDragging = false;
      };

      const domEl = renderer.domElement;
      domEl.addEventListener("pointerdown", onPointerDown);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerup", onPointerUp);

      const handleResize = () => {
        if (!container) return;
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        updateStagePlacement(w);
      };
      window.addEventListener("resize", handleResize);

      const clock = new THREE.Clock();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        // Smooth organic wave along bottom horizon
        for (let i = 0; i < silkPos.count; i++) {
          const x = silkPos.getX(i);
          const y = silkPos.getY(i);
          const wave =
            Math.sin(x * 0.42 + t * 0.75) * 0.34 +
            Math.cos(y * 0.55 + t * 0.6) * 0.22;
          silkPos.setZ(i, baseZ[i] + wave);
        }
        silkPos.needsUpdate = true;
        silkGeo.computeVertexNormals();

        if (!stateRef.current.isDragging && stateRef.current.autoSpin) {
          stateRef.current.targetRotY += 0.0022;
        }

        currentRotY += (stateRef.current.targetRotY - currentRotY) * 0.085;
        currentRotX += (stateRef.current.targetRotX - currentRotX) * 0.085;

        hoodiePivot.rotation.y = currentRotY;
        hoodiePivot.rotation.x = currentRotX;
        hoodiePivot.position.y = Math.sin(t * 1.1) * 0.05;

        ring1.rotation.z = t * 0.22;
        ring2.rotation.z = -t * 0.18;
        ring3.rotation.z = t * 0.14;

        particles.rotation.y = t * 0.015;

        renderer.render(scene, camera);
      };

      animate();

      return () => {
        disposed = true;
        cancelAnimationFrame(animationFrameId);
        domEl.removeEventListener("pointerdown", onPointerDown);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
        window.removeEventListener("resize", handleResize);
        dracoLoader.dispose();
        stateRef.current.mats = null;
        stateRef.current.hoodieMaterials = [];
        if (loadedGltfScene) {
          loadedGltfScene.traverse((child) => {
            if (child.isMesh) {
              child.geometry?.dispose();
              const mats = Array.isArray(child.material)
                ? child.material
                : [child.material];
              mats.forEach((m) => m?.dispose?.());
            }
          });
        }
        silkGeo.dispose();
        silkMat.dispose();
        ring1Geo.dispose();
        ring2Geo.dispose();
        ring3Geo.dispose();
        orbGeo.dispose();
        ringDarkMat.dispose();
        ringChromeMat.dispose();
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
      title="Drag to rotate 360°"
      className={`absolute inset-0 w-full h-full z-[1] cursor-grab active:cursor-grabbing touch-pan-y transition-opacity duration-700 ${
        modelLoaded ? "opacity-100" : "opacity-80"
      }`}
    />
  );
}
