import { describe, it, expect, beforeEach } from "vitest";
import { useSceneStore } from "../lib/store";

describe("useSceneStore", () => {
  beforeEach(() => {
    useSceneStore.getState().resetScene();
  });

  it("has correct initial state", () => {
    const state = useSceneStore.getState();
    expect(state.currentScene).toBe("hero");
    expect(state.scrollProgress).toBe(0);
  });

  it("setCurrentScene updates the scene", () => {
    useSceneStore.getState().setCurrentScene("pharma-wms");
    expect(useSceneStore.getState().currentScene).toBe("pharma-wms");
  });

  it("clears the canvas dim on resetScene", () => {
    useSceneStore.getState().setCanvasDimmed(true);
    expect(useSceneStore.getState().canvasDimmed).toBe(true);

    useSceneStore.getState().resetScene();
    expect(useSceneStore.getState().canvasDimmed).toBe(false);
  });

  it("setScrollProgress clamps to the given value", () => {
    useSceneStore.getState().setScrollProgress(0.75);
    expect(useSceneStore.getState().scrollProgress).toBe(0.75);
  });

  it("resetScene returns to initial state", () => {
    useSceneStore.getState().setCurrentScene("pharma-wms");
    useSceneStore.getState().setScrollProgress(0.5);
    useSceneStore.getState().resetScene();
    const state = useSceneStore.getState();
    expect(state.currentScene).toBe("hero");
    expect(state.scrollProgress).toBe(0);
  });
});
