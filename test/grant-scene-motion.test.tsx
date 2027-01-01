/**
 * @vitest-environment jsdom
 */
// Value: protects=GrantScene's points start scattered, gather onto their cluster centers as scroll progress reaches 1,
//   and go back to the same start when progress returns to 0; under reduced motion or on a phone they never move;
//   fails_when=the frame loop writes to an array the geometry doesn't draw, overwrites the start positions, stops
//   flagging the attribute for upload, or loses its reduced-motion or phone guard; why_new=scenes.test.tsx mocks
//   useFrame, so nothing ran the loop; seam=none (real R3F reconciler and three.js objects; the WebGL renderer is a
//   stub with no-op methods); no_claim=what the points look like in a real WebGL canvas
import { afterEach, describe, expect, it, vi } from "vitest";
import React from "react";
import { act, advance, createRoot, extend, type ReconcilerRoot, type RootState } from "@react-three/fiber";
import * as THREE from "three";
import { GrantScene } from "@/components/scenes/GrantScene";

// <Canvas> registers the THREE namespace itself; a bare createRoot does not.
extend(THREE as never);
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function setMedia(matching: string | null) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    configurable: true,
    value: (query: string) => ({
      matches: matching !== null && query.includes(matching),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }),
  });
}

const fakeRenderer = {
  render: vi.fn(),
  setSize: vi.fn(),
  setPixelRatio: vi.fn(),
  dispose: vi.fn(),
  domElement: document.createElement("canvas"),
};

let root: ReconcilerRoot<HTMLCanvasElement> | null = null;
let state: RootState;
let clock = 0;

async function mount() {
  const canvas = document.createElement("canvas");
  root = createRoot(canvas);
  await act(async () => {
    await root!.configure({
      gl: fakeRenderer as never,
      frameloop: "never",
      size: { width: 1440, height: 900, top: 0, left: 0 },
      dpr: 1,
    });
    root!.render(<GrantScene progress={0} active />);
  });
  const { _roots } = await import("@react-three/fiber");
  state = _roots.get(canvas)!.store.getState();
  clock = 0;
}

/** Renders the scene at `progress` and runs one frame. */
async function scrollTo(progress: number) {
  await act(async () => root!.render(<GrantScene progress={progress} active />));
  clock += 0.016;
  advance(clock, true, state);
}

function attribute(): THREE.BufferAttribute {
  let found: THREE.BufferAttribute | undefined;
  state.scene.traverse((obj) => {
    const points = obj as THREE.Points;
    if (points.isPoints) found = points.geometry.attributes.position as THREE.BufferAttribute;
  });
  return found!;
}

const positions = () => Array.from(attribute().array);

afterEach(async () => {
  if (root) await act(async () => root!.unmount());
  root = null;
});

describe("GrantScene points", () => {
  it("scatter at the top, gather into five clusters at the end, and scatter back the same way", async () => {
    setMedia(null);
    await mount();
    await scrollTo(0);
    const start = positions();
    const { version } = attribute();
    expect(new Set(start).size).toBeGreaterThan(200);
    expect(Math.max(...start.map(Math.abs))).toBeLessThanOrEqual(1.2);

    await scrollTo(1);
    const end = positions();
    const spots = new Set(Array.from({ length: 100 }, (_, i) => end.slice(i * 3, i * 3 + 3).map((n) => n.toFixed(3)).join()));
    expect(spots.size).toBe(5);
    expect(attribute().version).toBeGreaterThan(version);

    await scrollTo(0);
    expect(positions()).toEqual(start);
  });

  it.each([
    ["under reduced motion", "reduce"],
    ["on a phone", "max-width"],
  ])("stay scattered %s", async (_when, query) => {
    setMedia(query);
    await mount();
    const start = positions();
    await scrollTo(1);
    expect(positions()).toEqual(start);
  });
});
