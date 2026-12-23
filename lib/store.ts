import { create } from "zustand";

interface SceneState {
  currentScene: string;
  scrollProgress: number;
  canvasDimmed: boolean;
  setCurrentScene: (scene: string) => void;
  setScrollProgress: (progress: number) => void;
  setCanvasDimmed: (dimmed: boolean) => void;
  resetScene: () => void;
}

export const useSceneStore = create<SceneState>((set) => ({
  currentScene: "hero",
  scrollProgress: 0,
  canvasDimmed: false,
  setCurrentScene: (scene) => set({ currentScene: scene }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setCanvasDimmed: (dimmed) => set({ canvasDimmed: dimmed }),
  resetScene: () =>
    set({ currentScene: "hero", scrollProgress: 0, canvasDimmed: false }),
}));
