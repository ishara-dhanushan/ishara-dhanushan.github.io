"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Scroll configuration
const MAX_SPEED = 5000; // Maximum scrolling speed (pixels/second)
const SMOOTHNESS = 100; // Responsiveness of scrolling
const MAX_QUEUE = 50; // Maximum queued scroll distance (pixels)

// Check whether the event originates inside a separate scrollable area.
function isNestedScrollable(target: EventTarget | null): boolean {
  let element = target instanceof Element ? target : null;

  while (
    element &&
    element !== document.body &&
    element !== document.documentElement
  ) {
    const style = window.getComputedStyle(element);

    if (
      /(auto|scroll|overlay)/.test(style.overflowY) &&
      element.scrollHeight > element.clientHeight + 1
    ) {
      return true;
    }

    element = element.parentElement;
  }

  return false;
}

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let targetY = window.scrollY;
    let frameId: number | null = null;
    let previousTime: number | null = null;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    // Cancel pending animations when another navigation method is used.
    const cancelAnimation = () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }

      frameId = null;
      previousTime = null;
      targetY = window.scrollY;
    };

    const animate = (time: number) => {
      const deltaTime =
        previousTime === null ? 16.67 : Math.min(time - previousTime, 40);

      previousTime = time;

      targetY = Math.max(0, Math.min(targetY, getMaxScroll()));

      const currentY = window.scrollY;
      const distance = targetY - currentY;

      if (Math.abs(distance) < 0.5) {
        frameId = null;
        previousTime = null;
        return;
      }

      // Frame-rate-independent smoothing.
      const easing = 1 - Math.exp((-SMOOTHNESS * deltaTime) / 1000);

      // Enforce maximum movement per animation frame.
      const maxStep = MAX_SPEED * (deltaTime / 1000);

      const step =
        Math.sign(distance) * Math.min(Math.abs(distance) * easing, maxStep);

      window.scrollTo({
        top: currentY + step,
        behavior: "instant",
      });

      frameId = requestAnimationFrame(animate);
    };

    const handleWheel = (event: WheelEvent) => {
      // Preserve zoom, horizontal scrolling and reduced-motion preferences.
      if (
        event.defaultPrevented ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        reducedMotion.matches ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        isNestedScrollable(event.target)
      ) {
        return;
      }

      if (getMaxScroll() <= 0 || event.deltaY === 0) {
        return;
      }

      const multiplier =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? window.innerHeight
            : 1;

      const delta = event.deltaY * multiplier;

      // Preserve native behavior at page boundaries.
      if (
        (delta < 0 && window.scrollY <= 0 && targetY <= 0) ||
        (delta > 0 &&
          window.scrollY >= getMaxScroll() &&
          targetY >= getMaxScroll())
      ) {
        return;
      }

      event.preventDefault();

      // Prevent rapid wheel input from building up a long scrolling queue.
      targetY = Math.max(
        0,
        Math.min(
          getMaxScroll(),
          Math.max(
            window.scrollY - MAX_QUEUE,
            Math.min(window.scrollY + MAX_QUEUE, targetY + delta)
          )
        )
      );

      if (frameId === null) {
        frameId = requestAnimationFrame(animate);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        [
          "ArrowUp",
          "ArrowDown",
          "PageUp",
          "PageDown",
          "Home",
          "End",
          " ",
        ].includes(event.key)
      ) {
        cancelAnimation();
      }
    };

    const handleReducedMotionChange = () => {
      if (reducedMotion.matches) {
        cancelAnimation();
      }
    };

    window.addEventListener("wheel", handleWheel, {
      passive: false,
    });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", cancelAnimation);
    window.addEventListener("touchstart", cancelAnimation, {
      passive: true,
    });
    window.addEventListener("popstate", cancelAnimation);
    window.addEventListener("hashchange", cancelAnimation);
    reducedMotion.addEventListener("change", handleReducedMotionChange);

    return () => {
      cancelAnimation();

      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", cancelAnimation);
      window.removeEventListener("touchstart", cancelAnimation);
      window.removeEventListener("popstate", cancelAnimation);
      window.removeEventListener("hashchange", cancelAnimation);
      reducedMotion.removeEventListener("change", handleReducedMotionChange);
    };
  }, [pathname]);

  return null;
}
