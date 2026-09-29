import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { ThreeCanvas } from "@remotion/three";
import { continueRender, delayRender, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// Animates the smoke already painted in the image: a flow-map warp that drifts the pixels
// upward and swirls them, masked so Hanuman ji, the gada and the diya stay perfectly still.

const vertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  precision highp float;
  uniform sampler2D tex;
  uniform float t;
  uniform float fitX;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + 17.0; a *= 0.5; }
    return v;
  }

  // soft ellipse: 1 inside, 0 outside, feathered edge
  float blob(vec2 p, vec2 c, vec2 r) {
    float d = length((p - c) / r);
    return 1.0 - smoothstep(0.75, 1.35, d);
  }
  float capsule(vec2 p, vec2 a, vec2 b, float r) {
    vec2 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    float d = length(pa - ba * h) / r;
    return 1.0 - smoothstep(0.75, 1.35, d);
  }

  void main() {
    // image-space coords, origin top-left (cover-fit horizontally)
    vec2 uv = vec2(0.5 + (vUv.x - 0.5) * fitX, vUv.y);
    vec2 p = vec2(uv.x, 1.0 - uv.y);

    float keep = 0.0;
    keep = max(keep, blob(p, vec2(0.525, 0.22), vec2(0.085, 0.15)));  // head
    keep = max(keep, blob(p, vec2(0.52, 0.52), vec2(0.14, 0.23)));    // torso + arms
    keep = max(keep, blob(p, vec2(0.47, 0.80), vec2(0.21, 0.13)));    // crossed legs
    keep = max(keep, capsule(p, vec2(0.10, 0.76), vec2(0.42, 0.97), 0.045)); // gada handle
    keep = max(keep, blob(p, vec2(0.37, 0.92), vec2(0.11, 0.12)));    // gada head
    keep = max(keep, blob(p, vec2(0.575, 0.94), vec2(0.09, 0.08)));  // diya
    float m = 1.0 - keep;

    // flow field: slow swirl + steady upward drift (in p-space, up = -y)
    vec2 q = p * vec2(3.0, 2.2);
    float a1 = fbm(q + vec2(0.0, t * 0.04));
    float a2 = fbm(q + vec2(5.2, 1.3 - t * 0.03));
    vec2 flow = vec2(a1 - 0.5, a2 - 0.5) * 2.2 + vec2(0.08, -0.7);

    // two-phase flow map so the drift loops forever without visible resets
    float T = 7.0;
    float ph0 = fract(t / T);
    float ph1 = fract(t / T + 0.5);
    float w = abs(ph0 - 0.5) * 2.0;
    float s = 0.032 * m * m;
    vec2 o0 = flow * (ph0 - 0.5) * s;
    vec2 o1 = flow * (ph1 - 0.5) * s;
    // p-space offset -> texture uv (y flipped)
    vec3 c0 = texture2D(tex, uv - vec2(o0.x, -o0.y)).rgb;
    vec3 c1 = texture2D(tex, uv - vec2(o1.x, -o1.y)).rgb;
    vec3 flowed = mix(c0, c1, w);

    vec3 orig = texture2D(tex, uv).rgb;
    vec3 col = mix(orig, flowed, m);

    // faint breathing luminance in the smoke so it feels alive
    float lum = fbm(p * 4.0 + vec2(t * 0.05, -t * 0.08));
    col *= 1.0 + m * (lum - 0.5) * 0.12;

    gl_FragColor = vec4(col, 1.0);
  }
`;

const Plane: React.FC<{ readonly texture: THREE.Texture; readonly fitX: number }> = ({ texture, fitX }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const uniforms = useMemo(
    () => ({ tex: { value: texture }, t: { value: 0 }, fitX: { value: fitX } }),
    [texture, fitX],
  );
  uniforms.t.value = frame / fps;
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} depthTest={false} />
    </mesh>
  );
};

export const FlowingImage: React.FC<{ readonly src: string }> = ({ src }) => {
  const { width, height } = useVideoConfig();
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [handle] = useState(() => delayRender("Loading background texture"));

  useEffect(() => {
    new THREE.TextureLoader().load(staticFile(src), (tx) => {
      tx.minFilter = THREE.LinearFilter;
      tx.magFilter = THREE.LinearFilter;
      tx.generateMipmaps = false;
      tx.wrapS = THREE.ClampToEdgeWrapping;
      tx.wrapT = THREE.ClampToEdgeWrapping;
      setTexture(tx);
      continueRender(handle);
    });
  }, [src, handle]);

  const img = texture?.image as { width: number; height: number } | undefined;
  const fitX = img ? width / height / (img.width / img.height) : 1;

  return (
    <ThreeCanvas width={width} height={height} gl={{ antialias: false }} linear flat>
      {texture ? <Plane texture={texture} fitX={fitX} /> : null}
    </ThreeCanvas>
  );
};
