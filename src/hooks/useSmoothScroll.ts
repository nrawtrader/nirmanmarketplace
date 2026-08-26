import { useEffect } from "react";

/**
 * Gentle smooth scrolling for the home page.
 *
 * Adds inertia/easing to mouse-wheel scrolling so the page glides to a soft stop
 * instead of jumping. Because we drive the *real* scroll position via
 * requestAnimationFrame, the scroll-linked animations in ScrollStorySection
 * (framer-motion `useScroll`) also reveal smoothly and softly.
 *
 * Guards:
 *  - Disabled when the user prefers reduced motion.
 *  - Only active for fine-pointer devices (mouse/trackpad); touch keeps its own
 *    native momentum scrolling.
 *  - Skips wheel events over nested scrollable areas (cart drawer, dropdowns,
 *    dialogs) and when page scroll is locked.
 *  - Fully cleans up on unmount, so every other route is left on native scroll.
 */
export function useSmoothScroll() {
  useEffect(() => {
    const matches = (query: string) => window.matchMedia(query).matches;

    // Respect accessibility, and only smooth where a wheel actually exists.
    if (matches("(prefers-reduced-motion: reduce)") || !matches("(pointer: fine)")) {
      return;
    }

    const root = document.documentElement;
    // Turn off CSS `scroll-behavior: smooth` while we animate scroll ourselves.
    root.classList.add("smooth-scroll-active");

    const EASE = 0.1; // lower = softer / slower glide
    let target = window.scrollY;
    let current = window.scrollY;
    let raf: number | null = null;
    let running = false;

    const maxScroll = () => Math.max(0, root.scrollHeight - window.innerHeight);
    const clamp = (value: number) => Math.max(0, Math.min(value, maxScroll()));

    // Let native scroll handle wheels over a nested scrollable element.
    const overScrollable = (node: EventTarget | null) => {
      let el = node instanceof HTMLElement ? node : null;
      while (el && el !== document.body) {
        if (el.dataset.lenisPrevent !== undefined) return true;
        const overflowY = getComputedStyle(el).overflowY;
        if ((overflowY === "auto" || overflowY === "scroll") && el.scrollHeight > el.clientHeight) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const step = () => {
      current += (target - current) * EASE;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        running = false;
        raf = null;
      }
      window.scrollTo(0, current);
      if (running) raf = requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      // Leave zoom, locked scroll, and nested scroll areas to the browser.
      if (event.ctrlKey || overScrollable(event.target)) return;
      if (getComputedStyle(document.body).overflow === "hidden") return;

      event.preventDefault();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      target = clamp(target + event.deltaY * unit);

      if (!running) {
        running = true;
        current = window.scrollY; // resync if scrolled by other means
        raf = requestAnimationFrame(step);
      }
    };

    // Keep the target aligned when the page is scrolled by anything but the wheel
    // (keyboard, scrollbar drag, hash links).
    const onScroll = () => {
      if (!running) {
        target = window.scrollY;
        current = window.scrollY;
      }
    };
    const onResize = () => {
      target = clamp(target);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf !== null) cancelAnimationFrame(raf);
      root.classList.remove("smooth-scroll-active");
    };
  }, []);
}
