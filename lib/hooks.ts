import { useCallback, useEffect, useSyncExternalStore, type RefObject } from "react";
import { useSceneStore } from "@/lib/store";

/**
 * Whether `query` matches right now, kept current as it changes. False in the server
 * render and during hydration, so the markup agrees, then the real value.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/**
 * Dims the 3D canvas once `ref`'s element rises above `threshold` of the viewport
 * height, and keeps it dim below that point. Clears the dim on unmount.
 *
 * It reads position on every scroll because a jump (Home, End) can skip over an
 * IntersectionObserver's trigger zone without firing it. Only one dimming owner
 * may be mounted per page: each resets the shared flag on unmount.
 */
export function useDimCanvasBelow(ref: RefObject<HTMLElement | null>, threshold: number): void {
  const setCanvasDimmed = useSceneStore((s) => s.setCanvasDimmed);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      setCanvasDimmed(el.getBoundingClientRect().top < window.innerHeight * threshold);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      setCanvasDimmed(false);
    };
  }, [ref, threshold, setCanvasDimmed]);
}
