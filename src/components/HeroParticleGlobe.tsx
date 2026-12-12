"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/theme";
import {
  decodePortraitCloud,
  PORTRAIT_CLOUD_COUNT,
  PORTRAIT_UV_STEP_X,
  PORTRAIT_UV_STEP_Y,
  PORTRAIT_WORLD_STEP,
} from "@/data/portraitCloud";

interface HeroParticleGlobeProps {
  externalHot?: boolean;
  showcaseMode?: "portrait" | "globe";
}

interface ProjectedHotspot {
  x: number;
  y: number;
  pinX: number;
  pinY: number;
  openBelow: boolean;
  visible: boolean;
  scale: number;
}

interface TargetBounds {
  left: number;
  top: number;
  width: number;
  height: number;
}

const VERTEX_SHADER = `
  attribute vec3 aFrom;
  attribute float aGroup;
  attribute float aParam;
  attribute vec3 aSeed;
  attribute vec3 aPortraitPos;
  attribute vec3 aPortraitMeta;

  uniform float uTime;
  uniform float uIntro;
  uniform float uMorph;
  uniform float uOrbitAngle;
  uniform float uRotY;
  uniform float uRotX;
  uniform float uHotGlow;
  uniform vec2 uScaleXY;
  uniform vec2 uTargetNdc;
  uniform float uPointScale;
  uniform float uPortraitStepPx;
  uniform float uPixelRatio;
  uniform vec2 uCursorWorld;
  uniform vec2 uCursorVel;
  uniform float uCursorActive;
  uniform float uIsLight;

  varying vec3 vColor;
  varying vec4 vState;
  varying vec4 vTexInfo;

  mat3 rotY(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
  }

  mat3 rotX(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c);
  }

  mat3 rotZ(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0);
  }

  void main() {
    float m = clamp(uMorph, 0.0, 1.0);
    vec3 globePos = aFrom;
    float pulsarBeam = 0.0;
    float pulseBeat = 0.0;

    // Cohesive, balanced triaxial pulsar rings with opposing magnetic beam shockwaves
    if (aGroup > 0.5 && aGroup < 1.5) {
      float rIdx = aParam;
      float ringSpeed = rIdx < 0.5 ? 0.22 : (rIdx < 1.5 ? -0.16 : 0.12);
      float ang = aFrom.z + uOrbitAngle * ringSpeed;

      // Dual opposing pulsar beams spinning evenly along each orbit
      float beamSpeed = rIdx < 0.5 ? 1.35 : (rIdx < 1.5 ? -1.1 : 0.9);
      pulsarBeam = pow(0.5 + 0.5 * cos(ang * 2.0 - uTime * beamSpeed), 14.0);
      pulseBeat = pow(max(0.0, sin(uTime * 1.45 - rIdx * 1.05)), 4.0);

      // Clean radial pulsar wave breathing without losing circular arrangement
      float rad = aFrom.x + pulsarBeam * (0.09 + 0.14 * pulseBeat) + 0.035 * sin(uTime * 1.2 - rIdx);
      vec3 ringLocal = vec3(cos(ang) * rad, aFrom.y, sin(ang) * rad);

      // Balanced triaxial gyroscope planes: equatorial + two mirrored diagonals
      float baseTx = rIdx < 0.5 ? 0.24 : -0.44;
      float baseTz = rIdx < 0.5 ? 0.0 : (rIdx < 1.5 ? 0.58 : -0.58);
      float harmonicSway = 0.032 * sin(uTime * 0.52 + rIdx * 2.09439);
      globePos = rotZ(baseTz) * (rotX(baseTx + harmonicSway) * ringLocal);
    }

    // Smooth spiral transition between Harsh's 3D portrait and Pulsar Globe
    float arcSwirl = sin(m * 3.14159265);
    vec3 swirlOffset = (aSeed - vec3(0.5)) * arcSwirl * 2.25;
    vec3 pos = mix(aPortraitPos, globePos, m) + swirlOffset;

    // Intro inward gather over 2.2s
    vec3 burstDir = normalize(pos + vec3(0.001, 0.002, 0.001));
    float introInv = pow(1.0 - uIntro, 3.0);
    pos += burstDir * introInv * (8.5 + aSeed.y * 8.0);

    // Hotspot micro-buzz when active in globe mode
    if (aGroup > 1.5 && m > 0.5) {
      pos += normalize(pos + vec3(0.001)) * (m * uHotGlow * 0.045 * sin(uTime * 9.0 + aSeed.z * 40.0));
    }

    // Apply globe & drag orientation centered around local optical axis
    pos = rotX(uRotX) * (rotY(uRotY) * pos);

    // Cursor 2D-to-world repulsion field + glow lift
    float distToCursor = length(pos.xy - uCursorWorld);
    float field = smoothstep(2.15, 0.0, distToCursor) * uCursorActive;
    vec2 away = distToCursor > 0.001 ? normalize(pos.xy - uCursorWorld) : vec2(0.0, 1.0);
    pos.xy += away * field * 0.62 + uCursorVel * field * 0.45;
    pos.z += field * 0.35;

    // Symmetric optical-axis lens projection (zero keystone/oval stretch)
    float camDist = 15.4;
    vec3 viewPos = vec3(pos.x, pos.y, pos.z - camDist);

    float nearZ = 0.1;
    float farZ = 100.0;

    float clipW = -viewPos.z;
    float clipX = (viewPos.x * uScaleXY.x) + uTargetNdc.x * clipW;
    float clipY = (viewPos.y * uScaleXY.y) + uTargetNdc.y * clipW;
    float clipZ = (viewPos.z * (farZ + nearZ) + 2.0 * farZ * nearZ) / (nearZ - farZ);

    gl_Position = vec4(clipX, clipY, clipZ, clipW);

    // Base palette: Dark Obsidian uses #eeece8; Crisp White uses #18181b; accent strictly Dark Red
    vec3 baseInk = uIsLight > 0.5 ? vec3(0.11, 0.11, 0.13) : vec3(0.933, 0.925, 0.910);
    vec3 accentRed = uIsLight > 0.5 ? vec3(0.725, 0.110, 0.110) : vec3(0.863, 0.149, 0.149);
    vec3 hotRed = uIsLight > 0.5 ? vec3(0.820, 0.090, 0.090) : vec3(0.960, 0.240, 0.220);

    float isRandomAccent = step(0.980, aSeed.z);
    float isHotspot = step(1.5, aGroup);
    float isRing = step(0.5, aGroup) * (1.0 - isHotspot);

    vec3 globeColor = mix(baseInk, accentRed, isRandomAccent * 0.92);
    globeColor = mix(globeColor, mix(accentRed, hotRed, 0.45 + uHotGlow * 0.55), isHotspot);

    // Pulsar beam turns traveling nodes crisp red with bright peak intensity
    if (isRing > 0.5) {
      globeColor = mix(globeColor, hotRed, clamp(pulsarBeam * (0.65 + 0.35 * pulseBeat), 0.0, 0.95));
    }

    // Pure monochrome globe / scatter colors & 2D texture UV forwarding
    vec3 color = mix(baseInk, globeColor, m);

    // Cursor energy warms nearby particles toward red accent
    color = mix(color, hotRed, field * 0.55);

    float depthFade = smoothstep(-25.0, -8.0, viewPos.z);
    float globeSize = 2.0 + aSeed.x * 1.35;
    if (isRing > 0.5) {
      globeSize = 1.9 + aSeed.x * 0.9 + pulsarBeam * 1.65;
    }
    if (isHotspot > 0.5) {
      globeSize = 2.75 + aSeed.x * 1.6 + uHotGlow * 1.55;
    }

    float viewDepth = max(1.0, -viewPos.z);
    float scatterAmt = clamp(field * 1.45 + introInv * 2.0 + m * 1.6, 0.0, 1.0);
    // 1.24x sprite coverage ensures zero cracks at any DPI while Fragment Shader cleanly clips to [1x1] cell at rest
    float uvRatio = mix(1.24, 0.74, clamp(field * 0.9, 0.0, 1.0));
    float portraitCssPx = (uPortraitStepPx / viewDepth) * uvRatio;
    float globeCssPx = globeSize * (14.4 / viewDepth) * uPointScale;
    float pointCssPx = mix(portraitCssPx, globeCssPx, m);
    gl_PointSize = clamp(pointCssPx * uPixelRatio, 1.5, 28.0);

    vColor = color;
    float globeAlpha = isHotspot > 0.5
      ? (0.78 + uHotGlow * 0.22)
      : isRing > 0.5
        ? (0.50 + depthFade * 0.40 + pulsarBeam * 0.35)
        : (0.40 + depthFade * 0.50);
    float finalGlobeAlpha = clamp(globeAlpha + field * 0.28, 0.0, 1.0) * (1.0 - introInv * 0.4);
    vState = vec4(finalGlobeAlpha, m, scatterAmt, field);
    vTexInfo = vec4(aPortraitMeta.x, aPortraitMeta.y, aPortraitMeta.z, introInv);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform sampler2D uPortraitTex;
  uniform float uTexReady;
  uniform vec2 uUvCellStep;
  uniform float uAmbientFade;

  varying vec3 vColor;
  varying vec4 vState;
  varying vec4 vTexInfo;

  void main() {
    float vAlpha = vState.x;
    float vMorph = vState.y;
    float vScatter = vState.z;
    float vField = vState.w;
    vec2 vUvCenter = vTexInfo.xy;
    float vFallbackLum = vTexInfo.z;
    float vIntroInv = vTexInfo.w;
    float vUvRatio = mix(1.24, 0.74, clamp(vField * 0.9, 0.0, 1.0));

    vec2 c = gl_PointCoord - vec2(0.5);
    vec2 localCell = c * vUvRatio;
    float dCell = max(abs(localCell.x), abs(localCell.y)) * 2.0;

    // At rest, clip strictly to each grid cell's exact tile boundary: zero cracks & zero double-blend seams
    float boxCutoff = mix(1.015, 1.45, vScatter);
    if (vMorph < 0.98 && dCell > boxCutoff) discard;

    float dCircle = length(c) * 2.0;
    float useCircle = clamp(vMorph + vScatter * 0.85, 0.0, 1.0);
    if (useCircle > 0.35 && dCircle > 1.0) discard;

    vec2 sampleUv = clamp(vUvCenter + localCell * uUvCellStep, vec2(0.001), vec2(0.999));
    vec4 rawTex = texture2D(uPortraitTex, sampleUv);
    vec4 texColor = mix(vec4(vec3(vFallbackLum), 1.0), rawTex, uTexReady);

    // Pure 2D B&W portrait at rest; scattered particles softly glow crimson on hover
    vec3 portraitRgb = mix(texColor.rgb, vColor, clamp(vField * 0.65, 0.0, 1.0));
    vec3 finalRgb = mix(portraitRgb, vColor, vMorph);

    float circleMask = smoothstep(1.0, 0.16, dCircle);
    float portraitMask = mix(texColor.a, texColor.a * circleMask, clamp(vScatter * 0.85, 0.0, 1.0));
    float portraitAlpha = portraitMask * (1.0 - vIntroInv * 0.35);
    float globeAlpha = circleMask * vAlpha;

    float finalAlpha = mix(portraitAlpha, globeAlpha, vMorph) * uAmbientFade;
    if (finalAlpha < 0.004) discard;

    gl_FragColor = vec4(finalRgb, finalAlpha);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function buildParticleBuffers(count: number) {
  const rand = seededRandom(161077);
  const from = new Float32Array(count * 3);
  const group = new Float32Array(count);
  const param = new Float32Array(count);
  const seed = new Float32Array(count * 3);

  const sphereEnd = Math.floor(count * 0.62);
  const ringEnd = Math.floor(count * 0.9);
  const globeRadius = 3.65;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  // Surat, India hotspot oriented cleanly on front-lower-right hemisphere
  const hLen = Math.hypot(0.32, -0.34, 0.885);
  const hx = 0.32 / hLen;
  const hy = -0.34 / hLen;
  const hz = 0.885 / hLen;

  const t1x = hz;
  const t1y = 0;
  const t1z = -hx;
  const t1Len = Math.hypot(t1x, t1y, t1z) || 1;
  const u1x = t1x / t1Len;
  const u1y = t1y / t1Len;
  const u1z = t1z / t1Len;
  const v1x = hy * u1z - hz * u1y;
  const v1y = hz * u1x - hx * u1z;
  const v1z = hx * u1y - hy * u1x;

  const ringRadii = [4.65, 5.45, 6.25];
  const totalRingDots = Math.max(1, ringEnd - sphereEnd);
  const dotsPerRing = Math.max(1, Math.ceil(totalRingDots / 3));

  for (let i = 0; i < count; i++) {
    const idx3 = i * 3;
    seed[idx3] = rand();
    seed[idx3 + 1] = rand();
    seed[idx3 + 2] = rand();

    if (i < sphereEnd) {
      const k = i / sphereEnd;
      const y = 1 - k * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const jitterR = globeRadius + (rand() - 0.5) * 0.06;
      from[idx3] = Math.cos(theta) * rad * jitterR;
      from[idx3 + 1] = y * jitterR;
      from[idx3 + 2] = Math.sin(theta) * rad * jitterR;
      group[i] = 0;
      param[i] = k;
    } else if (i < ringEnd) {
      const offset = i - sphereEnd;
      const ringIdx = offset % 3;
      const slot = Math.floor(offset / 3);
      // Even deterministic spacing eliminates awkward ring clumps & empty gaps
      const angle = (slot / dotsPerRing) * Math.PI * 2 + (rand() - 0.5) * 0.004;
      const r = ringRadii[ringIdx] + (rand() - 0.5) * 0.055;

      from[idx3] = r;
      from[idx3 + 1] = (rand() - 0.5) * 0.038;
      from[idx3 + 2] = angle;
      group[i] = 1;
      param[i] = ringIdx;
    } else {
      const angle = rand() * Math.PI * 2;
      const discR = Math.pow(rand(), 0.72) * 0.50;
      const outLift = rand() * 0.20;
      const dx = (u1x * Math.cos(angle) + v1x * Math.sin(angle)) * discR;
      const dy = (u1y * Math.cos(angle) + v1y * Math.sin(angle)) * discR;
      const dz = (u1z * Math.cos(angle) + v1z * Math.sin(angle)) * discR;
      const surf = globeRadius + outLift;

      from[idx3] = hx * surf + dx;
      from[idx3 + 1] = hy * surf + dy;
      from[idx3 + 2] = hz * surf + dz;
      group[i] = 2;
      param[i] = 1;
    }
  }

  return {
    from,
    group,
    param,
    seed,
    hotspotAnchor: {
      x: hx * globeRadius,
      y: hy * globeRadius,
      z: hz * globeRadius,
    },
  };
}

function formatSuratTime(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "IST";
  }
}

export function HeroParticleGlobe({
  externalHot = false,
  showcaseMode = "portrait",
}: HeroParticleGlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const theme = useTheme();
  const isLightRef = useRef(theme === "light");
  const externalHotRef = useRef(externalHot);
  const showcaseModeRef = useRef<"portrait" | "globe">(showcaseMode);

  const [hotspotState, setHotspotState] = useState<ProjectedHotspot>({
    x: 840,
    y: 300,
    pinX: 840,
    pinY: 300,
    openBelow: false,
    visible: true,
    scale: 1,
  });
  const [pointerHot, setPointerHot] = useState(false);
  const [heroPinActive, setHeroPinActive] = useState(true);
  const [localTime, setLocalTime] = useState<string>("");
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    isLightRef.current = theme === "light";
  }, [theme]);

  useEffect(() => {
    externalHotRef.current = externalHot;
  }, [externalHot]);

  useEffect(() => {
    showcaseModeRef.current = showcaseMode;
  }, [showcaseMode]);

  useEffect(() => {
    const syncTime = () => setLocalTime(formatSuratTime());
    const initTimer = window.setTimeout(syncTime, 0);
    const interval = window.setInterval(syncTime, 15000);
    return () => {
      window.clearTimeout(initTimer);
      window.clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: true,
      powerPreference: "high-performance",
    });

    if (!gl) {
      const failTimer = window.setTimeout(() => setWebglReady(false), 0);
      return () => window.clearTimeout(failTimer);
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      const failTimer = window.setTimeout(() => setWebglReady(false), 0);
      return () => window.clearTimeout(failTimer);
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const failTimer = window.setTimeout(() => setWebglReady(false), 0);
      return () => window.clearTimeout(failTimer);
    }
    gl.useProgram(program);

    const particleCount = PORTRAIT_CLOUD_COUNT;
    const buffers = buildParticleBuffers(particleCount);
    const portraitBuffers = decodePortraitCloud(particleCount);

    const createdBuffers: WebGLBuffer[] = [];
    const bindAttr = (name: string, data: Float32Array, size: number) => {
      const loc = gl.getAttribLocation(program, name);
      if (loc === -1) return;
      const buf = gl.createBuffer();
      if (!buf) return;
      createdBuffers.push(buf);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
    };

    bindAttr("aFrom", buffers.from, 3);
    bindAttr("aGroup", buffers.group, 1);
    bindAttr("aParam", buffers.param, 1);
    bindAttr("aSeed", buffers.seed, 3);
    bindAttr("aPortraitPos", portraitBuffers.pos, 3);
    bindAttr("aPortraitMeta", portraitBuffers.tone, 3);

    const uniforms = {
      uTime: gl.getUniformLocation(program, "uTime"),
      uIntro: gl.getUniformLocation(program, "uIntro"),
      uMorph: gl.getUniformLocation(program, "uMorph"),
      uOrbitAngle: gl.getUniformLocation(program, "uOrbitAngle"),
      uRotY: gl.getUniformLocation(program, "uRotY"),
      uRotX: gl.getUniformLocation(program, "uRotX"),
      uHotGlow: gl.getUniformLocation(program, "uHotGlow"),
      uAmbientFade: gl.getUniformLocation(program, "uAmbientFade"),
      uScaleXY: gl.getUniformLocation(program, "uScaleXY"),
      uTargetNdc: gl.getUniformLocation(program, "uTargetNdc"),
      uPointScale: gl.getUniformLocation(program, "uPointScale"),
      uPortraitStepPx: gl.getUniformLocation(program, "uPortraitStepPx"),
      uPixelRatio: gl.getUniformLocation(program, "uPixelRatio"),
      uCursorWorld: gl.getUniformLocation(program, "uCursorWorld"),
      uCursorVel: gl.getUniformLocation(program, "uCursorVel"),
      uCursorActive: gl.getUniformLocation(program, "uCursorActive"),
      uIsLight: gl.getUniformLocation(program, "uIsLight"),
      uPortraitTex: gl.getUniformLocation(program, "uPortraitTex"),
      uTexReady: gl.getUniformLocation(program, "uTexReady"),
      uUvCellStep: gl.getUniformLocation(program, "uUvCellStep"),
    };

    let texReady = 0;
    const portraitTexture = gl.createTexture();
    if (portraitTexture) {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, portraitTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 0])
      );
    }
    const portraitImg = new window.Image();
    portraitImg.onload = () => {
      if (!portraitTexture) return;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, portraitTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, portraitImg);
      texReady = 1;
    };
    portraitImg.src = "/harsh-portrait.png";

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth || 1200;
    let height = window.innerHeight || 720;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let heroRestTarget: TargetBounds = {
      left: width > 900 ? width * 0.5 : 0,
      top: 0,
      width: width > 900 ? width * 0.5 : width,
      height: Math.min(height, 420),
    };

    const measureLayout = () => {
      width = container.clientWidth || window.innerWidth || 1200;
      height = container.clientHeight || window.innerHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextCanvasWidth = Math.floor(width * dpr);
      const nextCanvasHeight = Math.floor(height * dpr);
      if (canvas.width !== nextCanvasWidth || canvas.height !== nextCanvasHeight) {
        canvas.width = nextCanvasWidth;
        canvas.height = nextCanvasHeight;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);

      const targetEl = document.querySelector<HTMLElement>("[data-globe-target='true']");
      if (targetEl) {
        const tRect = targetEl.getBoundingClientRect();
        heroRestTarget = {
          left: tRect.left,
          top: tRect.top + window.scrollY,
          width: tRect.width,
          height: tRect.height,
        };
      } else {
        heroRestTarget = {
          left: width > 900 ? width * 0.5 : 0,
          top: 0,
          width: width > 900 ? width * 0.5 : width,
          height: Math.min(height, 420),
        };
      }
    };
    measureLayout();
    const observer = new ResizeObserver(measureLayout);
    observer.observe(container);
    const targetNode = document.querySelector<HTMLElement>("[data-globe-target='true']");
    if (targetNode) observer.observe(targetNode);

    // Interactive cursor, drag inertia, hotspot projection & full-page scroll state
    let pointerX = -999;
    let pointerY = -999;
    let pointerInside = false;
    let dragActive = false;
    let dragMoved = false;
    let downX = 0;
    let downY = 0;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let dragYaw = 0;
    let dragPitch = 0;
    let vYaw = 0;
    let vPitch = 0;

    let cursorWorldX = 0;
    let cursorWorldY = 0;
    let prevWorldX = 0;
    let prevWorldY = 0;
    let cursorVelX = 0;
    let cursorVelY = 0;
    let cursorAmt = 0;

    let hotHoverSticky = false;
    let hotGlow = 0;
    let morphVal = showcaseModeRef.current === "globe" ? 1 : 0;
    let orbitClock = 0;
    let baseTime = 0;
    let lastStamp = performance.now();
    const startStamp = lastStamp;
    let lastUiSync = 0;
    let rafId = 0;

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const targetEl = e.target instanceof Element ? e.target : null;
      if (
        targetEl?.closest(
          "a, button, [role='button'], input, textarea, select, label, summary, .spatial-glass, .clay-tile, .spatial-nav-glass, [data-no-drag='true']"
        )
      ) {
        return;
      }
      e.preventDefault();
      window.getSelection()?.removeAllRanges();
      document.documentElement.classList.add("select-none");
      dragActive = true;
      dragMoved = false;
      downX = e.clientX;
      downY = e.clientY;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerInside =
        pointerX >= 0 && pointerX <= width && pointerY >= 0 && pointerY <= height;

      if (dragActive) {
        const dx = e.clientX - prevPointerX;
        const dy = e.clientY - prevPointerY;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) {
          dragMoved = true;
          window.getSelection()?.removeAllRanges();
          document.body.setAttribute("data-cursor-drag", "true");
        }
        if (dragMoved) {
          vYaw = dx * 0.0055;
          vPitch = dy * 0.0042;
          dragYaw += vYaw;
          dragPitch = Math.max(-0.62, Math.min(0.62, dragPitch + vPitch));
        }
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
      }
    };

    const handlePointerUp = () => {
      dragActive = false;
      document.documentElement.classList.remove("select-none");
      document.body.removeAttribute("data-cursor-drag");
    };

    const handlePointerLeave = () => {
      pointerInside = false;
      dragActive = false;
      document.documentElement.classList.remove("select-none");
      document.body.removeAttribute("data-cursor-drag");
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("mouseleave", handlePointerLeave);

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastStamp) / 1000);
      lastStamp = now;

      if (!dragActive) {
        dragYaw += vYaw;
        dragPitch = Math.max(-0.62, Math.min(0.62, dragPitch + vPitch));
        vYaw *= 0.94;
        vPitch *= 0.94;
        dragYaw *= 0.985;
        dragPitch *= 0.97;
      }

      const introProgress = reducedMotion
        ? 1
        : Math.min(1, (now - startStamp) / 2200);

      const scrollY = window.scrollY;
      const heroSpan = Math.max(340, height * 0.72);
      const rawOut = Math.max(0, Math.min(1, scrollY / heroSpan));
      const smoothOut = rawOut * rawOut * (3 - 2 * rawOut);
      const isHeroView = smoothOut < 0.55;

      // Morph seamlessly from Harsh's 3D Portrait in Hero -> 1.5x Pulsar Globe on toggle or downward scroll
      const desiredMorph = showcaseModeRef.current === "globe" ? 1 : smoothOut;
      if (reducedMotion) {
        morphVal = desiredMorph;
      } else {
        morphVal += (desiredMorph - morphVal) * Math.min(1, dt * 6.5);
      }

      const isHotNow = (externalHotRef.current || hotHoverSticky) && isHeroView && morphVal > 0.72;
      const speedMult = reducedMotion ? 0 : isHotNow ? 0.06 : 1;
      orbitClock += dt * speedMult;
      baseTime += dt * (reducedMotion ? 0 : 1);

      // Lock 2D B&W portrait flat upright (0deg); unlock full 3D orbit when morphing to Globe
      const globeYaw = Math.sin(orbitClock * 0.22) * 0.32 + scrollY * 0.00045 + dragYaw;
      const rotY = globeYaw * morphVal;
      const rotX = dragPitch * morphVal;

      const camDist = 15.4;
      const baseF = 1 / Math.tan((44 * Math.PI) / 360);
      const isDesktop = width >= 1024;
      const portraitScale = isDesktop ? 1.40 : 1.64;
      const modelScale = portraitScale + (1.5 - portraitScale) * morphVal;

      // Blend from Hero showcase center -> ambient full-page background center smoothly as user scrolls
      const heroScaleRef = isDesktop
        ? Math.min(width * 0.52, Math.max(heroRestTarget.height * 1.38, 420))
        : Math.min(heroRestTarget.width * 0.9, heroRestTarget.height * 1.06);
      const ambientScaleRef = isDesktop
        ? Math.min(width * 0.58, height * 0.92)
        : Math.min(width * 0.92, height * 0.64);
      const refDim = heroScaleRef + (ambientScaleRef - heroScaleRef) * smoothOut;
      const scalePx = refDim * 0.5 * baseF * modelScale;
      const pointScale = Math.max(0.78, Math.min(1.3, scalePx / 880));
      const portraitStepPx = PORTRAIT_WORLD_STEP * scalePx;

      const heroCx = heroRestTarget.left + heroRestTarget.width * 0.5;
      const heroCy =
        heroRestTarget.top - scrollY + heroRestTarget.height * 0.48;
      const ambientCx = width * (isDesktop ? 0.54 : 0.5);
      const ambientCy = height * 0.5;

      const targetCx = heroCx + (ambientCx - heroCx) * smoothOut;
      const targetCy = heroCy + (ambientCy - heroCy) * smoothOut;
      const targetNdcX = (targetCx / Math.max(1, width)) * 2 - 1;
      const targetNdcY = 1 - (targetCy / Math.max(1, height)) * 2;
      const scaleClipX = (scalePx * 2) / Math.max(1, width);
      const scaleClipY = (scalePx * 2) / Math.max(1, height);

      // Keep backdrop clear in Hero (1.0) and smoothly refined behind lower cards (0.58)
      const ambientFade = 1.0 - smoothOut * 0.42;

      // Exact CPU projection of Surat hotspot matching symmetric lens math
      const ax = buffers.hotspotAnchor.x;
      const ay = buffers.hotspotAnchor.y;
      const az = buffers.hotspotAnchor.z;
      const cy = Math.cos(rotY);
      const sy = Math.sin(rotY);
      const rx1 = ax * cy + az * sy;
      const rz1 = -ax * sy + az * cy;
      const cx = Math.cos(rotX);
      const sx = Math.sin(rotX);
      const ry2 = ay * cx - rz1 * sx;
      const rz2 = ay * sx + rz1 * cx;

      const viewZ = camDist - rz2;
      const screenX = targetCx + (rx1 / viewZ) * scalePx;
      const screenY = targetCy - (ry2 / viewZ) * scalePx;
      const frontVisible = rz2 > 0.25 && isHeroView && morphVal > 0.78;

      if (pointerInside && frontVisible) {
        const dHot = Math.hypot(pointerX - screenX, pointerY - screenY);
        hotHoverSticky = hotHoverSticky ? dHot < 108 : dHot < 74;
      } else {
        hotHoverSticky = false;
      }

      if (hotHoverSticky) {
        document.body.setAttribute("data-cursor-hot", "true");
      } else {
        document.body.removeAttribute("data-cursor-hot");
      }

      const combinedHot = (externalHotRef.current || hotHoverSticky) && isHeroView;
      hotGlow += ((combinedHot ? 1 : 0) - hotGlow) * 0.14;

      if (pointerInside) {
        const effScale = Math.max(1, scalePx);
        const targetWX = ((pointerX - targetCx) / effScale) * camDist;
        const targetWY = ((targetCy - pointerY) / effScale) * camDist;
        prevWorldX = cursorWorldX;
        prevWorldY = cursorWorldY;
        cursorWorldX += (targetWX - cursorWorldX) * 0.25;
        cursorWorldY += (targetWY - cursorWorldY) * 0.25;
        cursorVelX += ((cursorWorldX - prevWorldX) * 2.2 - cursorVelX) * 0.2;
        cursorVelY += ((cursorWorldY - prevWorldY) * 2.2 - cursorVelY) * 0.2;
        cursorAmt += (1 - cursorAmt) * 0.1;
      } else {
        cursorVelX *= 0.9;
        cursorVelY *= 0.9;
        cursorAmt += (0 - cursorAmt) * 0.08;
      }

      if (now - lastUiSync > 32) {
        lastUiSync = now;
        const heroTopNow = heroRestTarget.top - scrollY;
        const minL = heroRestTarget.left + 64;
        const maxL = Math.max(minL, heroRestTarget.left + heroRestTarget.width - 84);
        const minT = Math.max(40, heroTopNow + 36);
        const maxT = Math.max(
          minT,
          Math.min(height - 44, heroTopNow + heroRestTarget.height - 40)
        );
        const pinX = Math.max(minL, Math.min(maxL, screenX));
        const pinY = Math.max(minT, Math.min(maxT, screenY));
        const openBelow = pinY < heroTopNow + heroRestTarget.height * 0.45;

        setPointerHot(hotHoverSticky);
        setHeroPinActive(isHeroView);
        setHotspotState({
          x: screenX,
          y: screenY,
          pinX,
          pinY,
          openBelow,
          visible: frontVisible,
          scale: Math.max(0.85, Math.min(1.1, 11.8 / viewZ)),
        });
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uniforms.uTime, baseTime);
      gl.uniform1f(uniforms.uIntro, introProgress);
      gl.uniform1f(uniforms.uMorph, morphVal);
      gl.uniform1f(uniforms.uOrbitAngle, orbitClock);
      gl.uniform1f(uniforms.uRotY, rotY);
      gl.uniform1f(uniforms.uRotX, rotX);
      gl.uniform1f(uniforms.uHotGlow, hotGlow);
      gl.uniform1f(uniforms.uAmbientFade, ambientFade);
      gl.uniform2f(uniforms.uScaleXY, scaleClipX, scaleClipY);
      gl.uniform2f(uniforms.uTargetNdc, targetNdcX, targetNdcY);
      gl.uniform1f(uniforms.uPointScale, pointScale);
      gl.uniform1f(uniforms.uPortraitStepPx, portraitStepPx);
      gl.uniform1f(uniforms.uPixelRatio, dpr);
      gl.uniform2f(uniforms.uCursorWorld, cursorWorldX, cursorWorldY);
      gl.uniform2f(uniforms.uCursorVel, cursorVelX, cursorVelY);
      gl.uniform1f(uniforms.uCursorActive, cursorAmt);
      gl.uniform1f(uniforms.uIsLight, isLightRef.current ? 1.0 : 0.0);
      if (portraitTexture) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, portraitTexture);
        gl.uniform1i(uniforms.uPortraitTex, 0);
      }
      gl.uniform1f(uniforms.uTexReady, texReady);
      gl.uniform2f(uniforms.uUvCellStep, PORTRAIT_UV_STEP_X, PORTRAIT_UV_STEP_Y);

      gl.drawArrays(gl.POINTS, 0, particleCount);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handlePointerLeave);
      document.documentElement.classList.remove("select-none");
      document.body.removeAttribute("data-cursor-hot");
      document.body.removeAttribute("data-cursor-drag");
      createdBuffers.forEach((buf) => gl.deleteBuffer(buf));
      if (portraitTexture) gl.deleteTexture(portraitTexture);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const isHotCardVisible = (externalHot || pointerHot) && hotspotState.visible && heroPinActive;

  return (
    <>
      {/* Full-Website Fixed 3D Pulsar Particle Backdrop (replaces background grids everywhere) */}
      <div
        ref={containerRef}
        aria-hidden={!webglReady}
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        {webglReady ? (
          <canvas
            ref={canvasRef}
            aria-label="Interactive 3D pulsar particle globe centered on Surat, India"
            className="block h-full w-full"
          />
        ) : null}
      </div>

      {/* Tracked Surat Hotspot Pin & Frosted Live IST Card (visible over Hero Globe) */}
      {hotspotState.visible && heroPinActive && showcaseMode === "globe" && (
        <div className="pointer-events-none fixed inset-0 z-20">
          <div
            style={{
              left: `${hotspotState.pinX}px`,
              top: `${hotspotState.pinY}px`,
              transform: "translate(-50%, -50%)",
            }}
            className="pointer-events-none absolute transition-opacity duration-200"
          >
            <button
              type="button"
              onClick={() => setPointerHot((prev) => !prev)}
              data-cursor-hot="true"
              className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium shadow-md backdrop-blur-md transition-all duration-200 ${
                isHotCardVisible
                  ? "border-white/40 bg-[#eeece8] text-[#09090b] dark:border-white/50 dark:bg-[#eeece8] dark:text-[#09090b]"
                  : "border-zinc-950/15 bg-white/85 text-zinc-900 dark:border-white/15 dark:bg-zinc-950/85 dark:text-zinc-100"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
              <span>Surat, India</span>
            </button>

            <div
              className={`pointer-events-none absolute left-1/2 w-[224px] -translate-x-1/2 rounded-2xl border p-3 shadow-2xl backdrop-blur-xl transition-all duration-200 sm:w-[248px] sm:p-3.5 ${
                hotspotState.openBelow ? "top-full mt-2.5" : "bottom-full mb-2.5"
              } ${
                isHotCardVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-1.5 opacity-0"
              } border-zinc-950/12 bg-white/92 text-zinc-900 dark:border-white/15 dark:bg-[#111115]/92 dark:text-zinc-100`}
            >
              <p className="text-xs font-semibold tracking-tight text-zinc-950 dark:text-white">
                Surat, India
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
                Engineering base · DATJ Infotech
              </p>
              <div className="mt-2 flex items-center gap-1.5 border-t border-zinc-950/10 pt-2 font-mono text-[10px] text-zinc-700 dark:border-white/10 dark:text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-[#dc2626]" />
                <span>{localTime ? `${localTime} local time · IST` : "IST (UTC+5:30)"}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
