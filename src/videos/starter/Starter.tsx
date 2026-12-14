// Minimal starter: a three.js scene inside Remotion, 1080x1920 vertical.
// It proves the stack (remotion + @remotion/three + react-three-fiber) renders.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";

export const STARTER_FRAMES = 90; // 3 s at 30 fps

const Spinner: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  return (
    <mesh rotation={[t * 0.8, t * 1.2, 0]}>
      <torusKnotGeometry args={[1, 0.32, 160, 24]} />
      <meshToonMaterial color="#ff7a3d" />
    </mesh>
  );
};

export const Starter: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#5ec8ff, #c9f0ff)" }}>
      <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <Spinner />
      </ThreeCanvas>
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 220 }}>
        <div style={{ fontFamily: "sans-serif", fontWeight: 900, fontSize: 96, color: "white", opacity: titleOpacity, textShadow: "0 6px 0 #1b1b1b" }}>
          Remotion works
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
