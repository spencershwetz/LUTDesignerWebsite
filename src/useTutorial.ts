import { useEffect, useRef } from "react";

// A page may contain several tutorials. Attribute a badge to the last one in view.
let current: HTMLElement | null = null;

export function useTutorial(id: string) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const sent = new Set<string>();
    let frame = 0;

    function emit(metric: string) {
      if (!window.gtag || (metric !== "click" && sent.has(metric))) return;
      sent.add(metric);
      window.gtag("event", "guide_" + id + "_" + metric, { tutorial_id: id });
    }

    function measure() {
      frame = 0;
      if (!root || document.hidden || !window.gtag) return;
      const { top, bottom, height } = root.getBoundingClientRect();
      const viewport = window.innerHeight;
      if (height <= 0 || top > viewport * 0.65 || bottom < 1) return;
      current = root;
      emit("start");
      // Depth measures the furthest edge shown, including jumps via the step bar.
      for (const percent of [25, 50, 75, 100]) {
        if (top + height * percent / 100 <= viewport + 1) emit(String(percent));
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }

    function badge(event: MouseEvent) {
      const link = event.target instanceof Element
        ? event.target.closest('a[href^="https://apps.apple.com/"]') : null;
      if (!link?.querySelector("img") || (event.type === "auxclick" && event.button !== 1)) return;
      if (current !== root || !sent.has("start")) return;
      emit("badge");
      emit("click");
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule);
    document.addEventListener("load", schedule, true);
    document.addEventListener("click", badge, true);
    document.addEventListener("auxclick", badge, true);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
      document.removeEventListener("load", schedule, true);
      document.removeEventListener("click", badge, true);
      document.removeEventListener("auxclick", badge, true);
      if (current === root) current = null;
    };
  }, [id]);
  return ref;
}
