"use client";

import { useEffect, useRef, useState } from "react";
import { unlock } from "@/components/quest/store";

/*
  A live, generative digital-twin demo: a city rising from the desert at dusk.
  Drag to orbit, hover a tower to inspect it, flip to "blueprint" to see the
  wireframe, or generate a new city. three.js is loaded only when needed.
*/

type Mode = "render" | "blueprint";

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function MirageCity({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const api = useRef<{ setMode: (m: Mode) => void; regenerate: () => void } | null>(null);
  const [mode, setModeState] = useState<Mode>("render");
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
      const mount = mountRef.current;
      if (disposed || !mount) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        setStatus("fallback");
        return;
      }
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.style.touchAction = "pan-y";
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x0c0a09, 0.024);

      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 300);
      camera.position.set(34, 24, 34);

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.autoRotate = !reduce;
      controls.autoRotateSpeed = 0.5;
      controls.minPolarAngle = 0.55;
      controls.maxPolarAngle = 1.3;
      controls.target.set(0, 2.5, 0);

      scene.add(new THREE.HemisphereLight(0x9fb3c2, 0x2a1a10, 0.85));
      const sun = new THREE.DirectionalLight(0xffb27a, 2.8);
      sun.position.set(-24, 12, 8);
      scene.add(sun);
      const rim = new THREE.DirectionalLight(0x6f86a0, 0.9);
      rim.position.set(18, 12, -22);
      scene.add(rim);


      const ground = new THREE.Mesh(
        new THREE.CircleGeometry(90, 72),
        new THREE.MeshStandardMaterial({ color: 0x17110d, roughness: 1, metalness: 0 }),
      );
      ground.rotation.x = -Math.PI / 2;
      scene.add(ground);
      const grid = new THREE.GridHelper(120, 120, 0xff6a2b, 0xff6a2b);
      const gridMat = grid.material as InstanceType<typeof THREE.LineBasicMaterial>;
      gridMat.transparent = true;
      gridMat.opacity = 0.06;
      grid.position.y = 0.01;
      scene.add(grid);

      const city = new THREE.Group();
      scene.add(city);

      const uniforms = { uWin: { value: 1 } };
      const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78, metalness: 0.08, transparent: true });
      material.onBeforeCompile = (shader) => {
        shader.uniforms.uWin = uniforms.uWin;
        shader.vertexShader = shader.vertexShader
          .replace(
            "#include <common>",
            "#include <common>\nvarying vec3 vWp;\nvarying vec3 vObjN;\nvarying float vSeed;",
          )
          .replace(
            "#include <project_vertex>",
            `#include <project_vertex>
            vec4 mcWp = vec4(transformed, 1.0);
            #ifdef USE_INSTANCING
              mcWp = instanceMatrix * mcWp;
            #endif
            vWp = (modelMatrix * mcWp).xyz;
            vObjN = normal;
            vSeed = fract(sin(float(gl_InstanceID) * 12.9898) * 43758.5453);`,
          );
        shader.fragmentShader = shader.fragmentShader
          .replace(
            "#include <common>",
            "#include <common>\nvarying vec3 vWp;\nvarying vec3 vObjN;\nvarying float vSeed;\nuniform float uWin;",
          )
          .replace(
            "#include <emissivemap_fragment>",
            `#include <emissivemap_fragment>
            float side = 1.0 - step(0.5, abs(vObjN.y));
            float u = (vWp.x + vWp.z) * 2.6;
            float v = vWp.y * 2.3;
            vec2 cell = vec2(floor(u), floor(v));
            float r = fract(sin(dot(cell + vSeed * 17.0, vec2(12.9898, 78.233))) * 43758.5453);
            float lit = step(0.66 - vSeed * 0.3, r);
            float pane = step(0.3, fract(u)) * step(0.34, fract(v));
            float aboveGround = step(0.45, vWp.y);
            totalEmissiveRadiance += vec3(1.0, 0.5, 0.2) * side * lit * pane * aboveGround * uWin * (0.55 + r * 0.6);`,
          );
      };

      const lineMat = new THREE.LineBasicMaterial({ color: 0xff6a2b, transparent: true, opacity: 0 });

      type Building = { x: number; z: number; w: number; h: number };
      let buildings: Building[] = [];
      let mesh: InstanceType<typeof THREE.InstancedMesh> | null = null;
      let lines: InstanceType<typeof THREE.LineSegments> | null = null;
      const boxGeo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
      const baseColors: InstanceType<typeof THREE.Color>[] = [];
      const ember = new THREE.Color(0xff6a2b);

      function generate(seed: number) {
        const rand = mulberry32(seed);
        const N = 36;
        const out: Building[] = [];
        const cx = (rand() - 0.5) * 6;
        const cz = (rand() - 0.5) * 6;
        for (let i = -N / 2; i <= N / 2; i++) {
          for (let j = -N / 2; j <= N / 2; j++) {
            if (i % 6 === 0 || j % 6 === 0) continue;
            const d = Math.hypot(i - cx * 0.3, (j - cz * 0.3) * 1.15) / (N / 2);
            if (d > 1) continue;
            if (rand() < 0.1 + d * 0.25) continue;
            const core = Math.pow(Math.max(0, 1 - Math.hypot(i - cx, j - cz) / (N / 2.2)), 2.4);
            let h = 0.35 + core * 13 * (0.3 + rand() * 0.95) + rand() * 1.1;
            if (rand() < 0.012 + core * 0.06) h *= 1.75;
            out.push({ x: i, z: j, w: 0.64 + rand() * 0.18, h });
          }
        }
        return out;
      }

      function build(seed: number) {
        if (mesh) {
          city.remove(mesh);
          mesh.dispose();
        }
        if (lines) {
          city.remove(lines);
          lines.geometry.dispose();
        }
        buildings = generate(seed);
        const maxH = Math.max(...buildings.map((b) => b.h));
        mesh = new THREE.InstancedMesh(boxGeo, material, buildings.length);
        const m = new THREE.Matrix4();
        const c = new THREE.Color();
        baseColors.length = 0;
        const pos = new Float32Array(buildings.length * 24 * 3);
        let k = 0;
        buildings.forEach((b, i) => {
          m.makeScale(b.w, b.h, b.w).setPosition(b.x, 0, b.z);
          mesh!.setMatrixAt(i, m);
          const t = b.h / maxH;
          c.setRGB(0.16 + t * 0.32, 0.13 + t * 0.22, 0.11 + t * 0.16);
          baseColors.push(c.clone());
          mesh!.setColorAt(i, c);
          const hw = b.w / 2;
          const xs = [b.x - hw, b.x + hw];
          const zs = [b.z - hw, b.z + hw];
          const corners = (y: number) => [
            [xs[0], y, zs[0]], [xs[1], y, zs[0]], [xs[1], y, zs[1]], [xs[0], y, zs[1]],
          ];
          const lo = corners(0);
          const hi = corners(b.h);
          for (let e = 0; e < 4; e++) {
            const n = (e + 1) % 4;
            for (const seg of [[lo[e], lo[n]], [hi[e], hi[n]], [lo[e], hi[e]]]) {
              for (const p of seg) {
                pos[k++] = p[0];
                pos[k++] = p[1];
                pos[k++] = p[2];
              }
            }
          }
        });
        mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        city.add(mesh);
        const lg = new THREE.BufferGeometry();
        lg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        lines = new THREE.LineSegments(lg, lineMat);
        city.add(lines);
        if (countRef.current) countRef.current.textContent = String(buildings.length);
        rise = reduce ? 1 : 0;
      }

      let rise = 0;
      let started = false;
      let seed = 20261203;
      build(seed);
      city.scale.y = 0.001;

      // Mode blend: 0 = render, 1 = blueprint
      let blend = 0;
      let blendTarget = 0;

      api.current = {
        setMode: (m) => {
          blendTarget = m === "blueprint" ? 1 : 0;
          unlock("builder");
        },
        regenerate: () => {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          build(seed);
          unlock("builder");
        },
      };

      // Hover inspection
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(9, 9);
      let hovered = -1;
      let dragging = false;
      const onMove = (e: PointerEvent) => {
        const r = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
        if (tipRef.current) {
          tipRef.current.style.transform = `translate(${e.clientX - r.left + 16}px, ${e.clientY - r.top + 16}px)`;
        }
      };
      const onLeave = () => pointer.set(9, 9);
      const onDown = () => {
        dragging = true;
        unlock("builder");
      };
      const onUp = () => (dragging = false);
      renderer.domElement.addEventListener("pointermove", onMove);
      renderer.domElement.addEventListener("pointerleave", onLeave);
      renderer.domElement.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);

      const setHover = (id: number) => {
        if (!mesh || id === hovered) return;
        if (hovered >= 0 && baseColors[hovered]) mesh.setColorAt(hovered, baseColors[hovered]);
        hovered = id;
        if (id >= 0) mesh.setColorAt(id, ember);
        if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
        const tip = tipRef.current;
        if (!tip) return;
        if (id < 0) {
          tip.style.opacity = "0";
          return;
        }
        const b = buildings[id];
        const h1 = Math.abs(Math.sin(id * 91.7 + seed)) ;
        const h2 = Math.abs(Math.sin(id * 13.3 + seed * 0.5));
        tip.style.opacity = "1";
        tip.innerHTML = `<p class="label" style="color:var(--ember)">Tower ${String(id + 1).padStart(3, "0")}</p>
          <p style="margin-top:6px">Height <b>${Math.round(b.h * 17)} m</b></p>
          <p>Occupancy <b>${Math.round(58 + h1 * 40)}%</b></p>
          <p>Energy <b>${Math.round(90 + h2 * 110)} kWh/m²</b></p>`;
      };

      const resize = () => {
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        renderer.setSize(w, h, false);
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        camera.aspect = w / h;
        camera.fov = w < 640 ? 40 : 30;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(mount);

      let visible = false;
      let raf = 0;
      const io = new IntersectionObserver(
        ([e]) => {
          visible = e.isIntersecting;
          if (visible) {
            started = true;
            if (!raf) raf = requestAnimationFrame(loop);
          }
        },
        { threshold: 0.15 },
      );
      io.observe(mount);

      const clock = new THREE.Timer();
      function loop() {
        raf = 0;
        if (!visible) return;
        clock.update();
        const dt = Math.min(clock.getDelta(), 0.05);
        if (started && rise < 1) rise = Math.min(1, rise + dt / 1.8);
        const eased = 1 - Math.pow(1 - rise, 3);
        city.scale.y = Math.max(0.001, eased);
        blend += (blendTarget - blend) * Math.min(1, dt * 5);
        material.opacity = 1 - blend * 0.86;
        material.depthWrite = blend < 0.5;
        lineMat.opacity = blend * 0.85;
        gridMat.opacity = 0.06 + blend * 0.16;
        uniforms.uWin.value = 1 - blend;
        controls.update();

        if (!dragging && mesh && pointer.x < 2) {
          raycaster.setFromCamera(pointer, camera);
          const hit = raycaster.intersectObject(mesh, false)[0];
          setHover(hit?.instanceId ?? -1);
        } else if (pointer.x >= 2) {
          setHover(-1);
        }
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      }

      setStatus("ready");

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointerup", onUp);
        renderer.domElement.removeEventListener("pointermove", onMove);
        renderer.domElement.removeEventListener("pointerleave", onLeave);
        renderer.domElement.removeEventListener("pointerdown", onDown);
        controls.dispose();
        mesh?.dispose();
        lines?.geometry.dispose();
        boxGeo.dispose();
        material.dispose();
        lineMat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        api.current = null;
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  const setMode = (m: Mode) => {
    setModeState(m);
    api.current?.setMode(m);
  };

  return (
    <div className={`relative overflow-hidden rounded-[1.75rem] border border-line-night bg-night ${className}`}>
      <div ref={mountRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
      {status === "fallback" && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/media/dubai.webp" alt="City skyline at night" className="absolute inset-0 h-full w-full object-cover opacity-70" />
      )}
      {status === "loading" && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="label animate-pulse text-bone-faint">Raising the city…</span>
        </div>
      )}

      <div
        ref={tipRef}
        className="pointer-events-none absolute left-0 top-0 z-10 rounded-xl border border-line-night bg-night/90 px-3.5 py-3 text-[0.82rem] leading-snug text-bone-soft opacity-0 backdrop-blur transition-opacity duration-200 [&_b]:font-semibold [&_b]:text-bone"
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-6">
        <p className="label flex items-center gap-2 text-bone">
          <span className="h-1.5 w-1.5 rounded-full bg-ember" style={{ animation: "pulse-dot 1.6s ease-in-out infinite" }} />
          Live WebGL · drag to orbit
        </p>
        <p className="label hidden text-right text-bone-faint sm:block">
          <span ref={countRef}>0</span> buildings
          <br />
          synthetic demo data
        </p>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-3 p-5 sm:p-6">
        <div className="flex rounded-full border border-line-night bg-night/80 p-1 backdrop-blur" role="group" aria-label="View mode">
          {(["render", "blueprint"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className={`rounded-full px-4 py-1.5 text-sm capitalize transition-colors ${mode === m ? "bg-ember text-night" : "text-bone-soft hover:text-bone"}`}
            >
              {m}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => api.current?.regenerate()}
          className="rounded-full border border-line-night bg-night/80 px-4 py-2 text-sm text-bone-soft backdrop-blur transition-colors hover:text-bone"
        >
          ↻ Generate a new city
        </button>
      </div>
    </div>
  );
}
