"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { DecalGeometry } from "three/examples/jsm/geometries/DecalGeometry.js";

/**
 * Interactive 3D Hoodie preview that projects a buyer's uploaded logo onto
 * the front chest, left chest, or back of the real 3D cloth-simulated hoodie.
 */
export default function BrandingStudio3D({
  logoSrc,
  garmentColor = "obsidian",
  placement = "center-chest",
  logoScale = 1,
  sideView = "front",
}) {
  const containerRef = useRef(null);
  const [loading, setLoading] = useState(true);

  const refs = useRef({
    scene: null,
    hoodieGroup: null,
    targetMesh: null,
    decalMesh: null,
    hoodieMats: [],
    targetRotY: 0,
  });

  // Flip 3D hoodie when Front/Back side changes
  useEffect(() => {
    refs.current.targetRotY = sideView === "back" ? Math.PI : 0;
  }, [sideView]);

  // Update garment fabric color dynamically
  useEffect(() => {
    refs.current.hoodieMats.forEach((mat) => {
      if (garmentColor === "charcoal") {
        mat.color.setHex(0x2e3038);
      } else if (garmentColor === "white") {
        mat.color.setHex(0xe4e4e7);
      } else {
        mat.color.setHex(0x141518);
      }
      mat.needsUpdate = true;
    });
  }, [garmentColor]);

  // Project uploaded logo texture onto 3D mesh via DecalGeometry
  useEffect(() => {
    const { hoodieGroup, targetMesh } = refs.current;
    if (!hoodieGroup || !targetMesh) return;

    // Remove previous decal if any
    if (refs.current.decalMesh) {
      hoodieGroup.remove(refs.current.decalMesh);
      refs.current.decalMesh.geometry?.dispose();
      refs.current.decalMesh.material?.map?.dispose();
      refs.current.decalMesh.material?.dispose();
      refs.current.decalMesh = null;
    }

    if (!logoSrc) return;

    let cancelled = false;
    const texLoader = new THREE.TextureLoader();

    texLoader.load(
      logoSrc,
      (texture) => {
        if (cancelled) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;

        // Temporarily reset pivot rotation for clean world-space raycast
        const savedRotY = hoodieGroup.rotation.y;
        const savedRotX = hoodieGroup.rotation.x;
        hoodieGroup.rotation.set(0, 0, 0);
        hoodieGroup.updateMatrixWorld(true);

        const raycaster = new THREE.Raycaster();
        let origin = new THREE.Vector3(0, 0.18, 3.0);
        let dir = new THREE.Vector3(0, 0, -1);

        if (placement === "left-chest") {
          origin.set(0.24, 0.28, 3.0);
          dir.set(0, 0, -1);
        } else if (placement === "back" || sideView === "back") {
          origin.set(0, 0.14, -3.0);
          dir.set(0, 0, 1);
        }

        raycaster.set(origin, dir);
        const hits = raycaster.intersectObject(targetMesh, true);

        if (hits.length > 0) {
          const hit = hits[0];
          const position = hit.point.clone();

          const normal = hit.face.normal.clone();
          const normalMatrix = new THREE.Matrix3().getNormalMatrix(
            hit.object.matrixWorld
          );
          normal.applyMatrix3(normalMatrix).normalize();

          const dummy = new THREE.Object3D();
          dummy.position.copy(position);
          dummy.lookAt(position.clone().add(normal));

          // Preserve image aspect ratio cleanly
          const img = texture.image;
          const aspect = img && img.width && img.height ? img.width / img.height : 1;
          const baseSize =
            (placement === "left-chest" ? 0.24 : placement === "back" ? 0.62 : 0.46) *
            logoScale;
          const decalW = aspect >= 1 ? baseSize : baseSize * aspect;
          const decalH = aspect >= 1 ? baseSize / aspect : baseSize;

          const decalGeo = new DecalGeometry(
            hit.object,
            position,
            dummy.rotation,
            new THREE.Vector3(decalW, decalH, 0.45)
          );

          const decalMat = new THREE.MeshStandardMaterial({
            map: texture,
            transparent: true,
            roughness: 0.45,
            metalness: 0.05,
            depthTest: true,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -4,
          });

          const decalMesh = new THREE.Mesh(decalGeo, decalMat);
          hoodieGroup.add(decalMesh);
          refs.current.decalMesh = decalMesh;
        } else {
          texture.dispose();
        }

        hoodieGroup.rotation.set(savedRotX, savedRotY, 0);
        hoodieGroup.updateMatrixWorld(true);
      },
      undefined,
      () => {}
    );

    return () => {
      cancelled = true;
    };
  }, [logoSrc, placement, logoScale, sideView, loading]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animId;
    let renderer;
    let disposed = false;

    try {
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 500;

      const scene = new THREE.Scene();
      refs.current.scene = scene;

      const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 100);
      camera.position.set(0, 0.08, 4.4);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const ambient = new THREE.AmbientLight(0xffffff, 1.65);
      scene.add(ambient);

      const key = new THREE.DirectionalLight(0xffffff, 3.6);
      key.position.set(4, 6, 5);
      scene.add(key);

      const rim = new THREE.DirectionalLight(0xe4e4e7, 2.8);
      rim.position.set(-5, 3, -4);
      scene.add(rim);

      const hoodieGroup = new THREE.Group();
      scene.add(hoodieGroup);
      refs.current.hoodieGroup = hoodieGroup;

      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath("/draco/");
      const gltfLoader = new GLTFLoader();
      gltfLoader.setDRACOLoader(dracoLoader);

      let loadedScene = null;

      gltfLoader.load("/models/hoodie-drape.glb", (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        loadedScene = model;

        model.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const s = 2.45 / maxDim;
        model.scale.multiplyScalar(s);
        model.position.set(-center.x * s, -center.y * s, -center.z * s);

        let largestMesh = null;
        let largestVol = 0;
        const mats = [];

        model.traverse((child) => {
          if (child.isMesh) {
            child.geometry.computeBoundingBox();
            const b = child.geometry.boundingBox;
            const d = new THREE.Vector3();
            b.getSize(d);
            const vol = d.x * d.y * d.z;
            if (vol > largestVol) {
              largestVol = vol;
              largestMesh = child;
            }

            const ms = Array.isArray(child.material)
              ? child.material
              : [child.material];
            ms.forEach((m) => {
              if (!m) return;
              if (!(m.name || "").toLowerCase().includes("label")) {
                m.roughness = 0.72;
                m.metalness = 0.08;
                m.side = THREE.DoubleSide;
                mats.push(m);
              }
            });
          }
        });

        refs.current.targetMesh = largestMesh;
        refs.current.hoodieMats = mats;

        mats.forEach((m) => {
          if (garmentColor === "charcoal") m.color.setHex(0x2e3038);
          else if (garmentColor === "white") m.color.setHex(0xe4e4e7);
          else m.color.setHex(0x141518);
        });

        hoodieGroup.add(model);
        setLoading(false);
      });

      let dragging = false;
      let lastX = 0;
      let currRotY = sideView === "back" ? Math.PI : 0;

      const onDown = (e) => {
        dragging = true;
        lastX = e.clientX;
      };
      const onMove = (e) => {
        if (!dragging) return;
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        refs.current.targetRotY += dx * 0.015;
      };
      const onUp = () => {
        dragging = false;
      };

      const domEl = renderer.domElement;
      domEl.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onUp);

      const handleResize = () => {
        if (!container) return;
        const nw = container.clientWidth || 480;
        const nh = container.clientHeight || 500;
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh);
      };
      const ro = new ResizeObserver(handleResize);
      ro.observe(container);

      const animate = () => {
        animId = requestAnimationFrame(animate);
        currRotY += (refs.current.targetRotY - currRotY) * 0.1;
        hoodieGroup.rotation.y = currRotY;
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        disposed = true;
        cancelAnimationFrame(animId);
        domEl.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        ro.disconnect();
        dracoLoader.dispose();
        if (refs.current.decalMesh) {
          refs.current.decalMesh.geometry?.dispose();
          refs.current.decalMesh.material?.map?.dispose();
          refs.current.decalMesh.material?.dispose();
        }
        if (loadedScene) {
          loadedScene.traverse((child) => {
            if (child.isMesh) {
              child.geometry?.dispose();
              const ms = Array.isArray(child.material)
                ? child.material
                : [child.material];
              ms.forEach((m) => m?.dispose?.());
            }
          });
        }
        renderer.dispose();
      };
    } catch (err) {
      console.warn("3D branding preview fallback:", err);
    }
  }, []);

  return (
    <div className="relative w-full h-full min-h-[420px]">
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
          <div className="w-8 h-8 border-2 border-[var(--sf-text)] border-t-transparent rounded-full animate-spin" />
          <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-[color:var(--sf-text-subtle)] mt-3">
            Preparing 3D Hoodie Canvas...
          </p>
        </div>
      )}
      <div
        ref={containerRef}
        title="Drag to spin 360°"
        className="w-full h-full min-h-[420px] cursor-grab active:cursor-grabbing touch-pan-y"
      />
    </div>
  );
}
