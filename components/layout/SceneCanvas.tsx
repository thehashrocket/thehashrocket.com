"use client";

import { useSyncExternalStore } from "react";
import { Canvas } from "@react-three/fiber";
import { setConsoleFunction, getConsoleFunction } from "three";
import { SceneRouter } from "../scenes/SceneRouter";
import { useSceneStore } from "@/lib/store";
import { isWebGLSupported } from "@/lib/webgl";
import { StaticFallback } from "./StaticFallback";

// Suppress THREE.Clock deprecation — r3f uses it internally; fixed upstream in a future release.
const prevConsole = getConsoleFunction();
setConsoleFunction((type, message, ...rest) => {
  if (type === "warn" && typeof message === "string" && message.includes("THREE.Clock")) return;
  if (prevConsole) {
    prevConsole(type, message, ...rest);
  } else {
    console[type]?.(message, ...rest);
  }
});

// WebGL support never changes while the page is open, so there is nothing to subscribe to.
const noSubscribe = () => () => {};

export default function SceneCanvas() {
  const webgl = useSyncExternalStore(noSubscribe, isWebGLSupported, () => false);
  const dimmed = useSceneStore((s) => s.canvasDimmed);

  if (!webgl) {
    return <StaticFallback />;
  }

  return (
    <Canvas
      className={`scene-canvas !fixed !inset-0 !-z-10 transition-opacity duration-[350ms] ease-out motion-reduce:transition-none ${dimmed ? "opacity-20" : ""}`}
      camera={{ position: [0, 0, 5], fov: 50 }}
      dpr={[1, 2]}
      aria-hidden
      style={{ position: "fixed", inset: 0, zIndex: -1 }}
    >
      <SceneRouter />
    </Canvas>
  );
}
