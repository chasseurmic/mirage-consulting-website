"use client";

import { useEffect, useRef } from "react";

/*
  The hero is the brand idea in one frame: a desert timelapse rendered through a
  WebGL heat-haze shader. Air shimmers over the sand, the pointer bends light
  like hot air, and a thin inferior mirage — the "lake" you see on hot ground —
  reflects the dunes along the bottom edge. Scrolling thickens the haze and
  drops the scene into night.
*/

const VERT = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uVideo;
uniform vec2 uMouse;
uniform float uTime;
uniform float uScroll;
uniform float uPointer;
in vec2 vUv;
out vec4 outColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
vec2 cover(vec2 uv) {
  float rs = uRes.x / uRes.y, rv = uVideo.x / uVideo.y;
  vec2 s = rs > rv ? vec2(1.0, rv / rs) : vec2(rs / rv, 1.0);
  vec2 c = (uv - 0.5) * s + 0.5;
  c.y = 1.0 - c.y;
  return c;
}
vec3 tex(vec2 uv) { return texture(uTex, cover(clamp(uv, 0.001, 0.999))).rgb; }

void main() {
  vec2 uv = vUv;
  float t = uTime;
  float aspect = uRes.x / uRes.y;

  // pointer lens
  vec2 d = (uv - uMouse) * vec2(aspect, 1.0);
  float md = length(d);
  float lens = exp(-md * md * 14.0) * uPointer;

  // heat haze: strongest over the sand, rising with scroll
  float ground = smoothstep(0.85, 0.05, uv.y);
  float amp = 0.0016 + 0.0052 * ground + 0.0115 * lens + 0.010 * uScroll;
  vec2 n = vec2(
    noise(vec2(uv.x * 5.0, uv.y * 34.0 - t * 1.7)),
    noise(vec2(uv.x * 6.5 + 7.0, uv.y * 40.0 - t * 1.25))
  );
  vec2 off = (n - 0.5) * 2.0 * amp * vec2(1.0, 0.4);
  off += normalize(d + 1e-5) * sin(md * 70.0 - t * 5.0) * 0.0032 * lens;

  vec3 col = tex(uv + off);

  // inferior mirage along the bottom edge
  float line = 0.13 + 0.012 * sin(t * 0.35);
  if (uv.y < line) {
    float dy = line - uv.y;
    float wob = (noise(vec2(uv.x * 14.0, uv.y * 90.0 - t * 2.6)) - 0.5) * 0.018;
    vec3 refl = tex(vec2(uv.x + wob, line + dy * 1.8 + 0.01));
    vec3 sky = tex(vec2(uv.x * 0.6 + 0.05 + wob, 0.9));
    refl = mix(refl, sky, 0.35);
    float k = smoothstep(0.0, 0.035, dy) * 0.6;
    col = mix(col, refl * vec3(0.92, 0.96, 1.04), k);
  }

  // dusk grade
  col = pow(col, vec3(1.12));
  col *= vec3(1.04, 0.95, 0.88);
  col *= mix(0.86, 0.32, uScroll);
  vec2 q = vUv - vec2(0.45, 0.5);
  col *= 1.0 - dot(q, q) * 1.05;
  col += (hash(uv * uRes + fract(t)) - 0.5) * 0.03;
  outColor = vec4(max(col, 0.0), 1.0);
}`;

export default function HeroMirage({ src, srcSmall, poster }: { src: string; srcSmall: string; poster: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const video = videoRef.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const gl = canvas.getContext("webgl2", { antialias: false, premultipliedAlpha: false, powerPreference: "high-performance" });
    if (!gl) return;

    const small = window.innerWidth < 900;
    video.src = small ? srcSmall : src;
    video.muted = true;
    video.playsInline = true;
    video.loop = true;
    video.play().catch(() => {});

    const compile = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uVideo = u("uVideo"), uMouse = u("uMouse"), uTime = u("uTime"), uScroll = u("uScroll"), uPointer = u("uPointer");

    let w = 0, h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.floor(wrap.clientWidth * dpr);
      h = Math.floor(wrap.clientHeight * dpr);
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const mouse = { x: 0.62, y: 0.42, tx: 0.62, ty: 0.42, p: 0, tp: 0 };
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
      mouse.tp = 1;
    };
    const onLeave = () => (mouse.tp = 0);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        video.play().catch(() => {});
        if (!raf) raf = requestAnimationFrame(frame);
      } else {
        video.pause();
      }
    });
    io.observe(wrap);

    let ready = false;
    let raf = 0;
    const start = performance.now();
    function frame(now: number) {
      raf = 0;
      if (!visible) return;
      if (video.readyState >= 2) {
        gl!.bindTexture(gl!.TEXTURE_2D, texture);
        gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB, gl!.RGB, gl!.UNSIGNED_BYTE, video);
        if (!ready) {
          ready = true;
          canvas.style.opacity = "1";
        }
      }
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      mouse.p += (mouse.tp - mouse.p) * 0.04;
      const scroll = Math.min(Math.max(window.scrollY / (wrap.clientHeight || 1), 0), 1);
      gl!.uniform2f(uRes, w, h);
      gl!.uniform2f(uVideo, video.videoWidth || 16, video.videoHeight || 9);
      gl!.uniform2f(uMouse, mouse.x, mouse.y);
      gl!.uniform1f(uTime, (now - start) / 1000);
      gl!.uniform1f(uScroll, scroll);
      gl!.uniform1f(uPointer, 0.35 + mouse.p * 0.65);
      if (ready) gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      video.pause();
      video.removeAttribute("src");
      video.load();
      gl.deleteTexture(texture);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, [src, srcSmall]);

  return (
    <div ref={wrapRef} className="absolute inset-0 overflow-hidden bg-night">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ filter: "brightness(.78) sepia(.12) saturate(1.05)" }}
      />
      <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[1.6s]" />
      <video ref={videoRef} className="pointer-events-none absolute left-0 top-0 h-px w-px opacity-0" muted playsInline loop preload="auto" aria-hidden />
    </div>
  );
}
