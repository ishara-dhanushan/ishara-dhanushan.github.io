"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Scroll configuration
const MAX_SPEED = 5000; // Maximum scrolling speed (pixels/second)
const SMOOTHNESS = 25; // Responsiveness of scrolling
const MAX_QUEUE = 600; // Maximum additional queued scroll distance (pixels)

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
    let animatedY = targetY;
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
      animatedY = targetY;
    };

    const animate = (time: number) => {
      const deltaTime =
        previousTime === null ? 16.67 : Math.min(time - previousTime, 40);

      previousTime = time;

      targetY = Math.max(0, Math.min(targetY, getMaxScroll()));

      // Keep a fractional position so browser pixel rounding cannot stall easing.
      animatedY = Math.max(0, Math.min(animatedY, getMaxScroll()));
      const distance = targetY - animatedY;

      if (Math.abs(distance) < 0.5) {
        window.scrollTo({ top: targetY, behavior: "instant" });
        cancelAnimation();
        return;
      }

      // Frame-rate-independent smoothing.
      const easing = 1 - Math.exp((-SMOOTHNESS * deltaTime) / 1000);

      // Enforce maximum movement per animation frame.
      const maxStep = MAX_SPEED * (deltaTime / 1000);

      const step =
        Math.sign(distance) * Math.min(Math.abs(distance) * easing, maxStep);

      animatedY += step;

      window.scrollTo({
        top: animatedY,
        behavior: "instant",
      });

      frameId = requestAnimationFrame(animate);
    };

    const handleWheel = (event: WheelEvent) => {
      // Read deltaMode first, then normalize line and page based wheel input.
      const deltaMode = event.deltaMode;
      const deltaX = event.deltaX;
      const deltaY = event.deltaY;

      // Preserve zoom, horizontal scrolling and reduced-motion preferences.
      if (
        event.defaultPrevented ||
        !event.cancelable ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        reducedMotion.matches ||
        Math.abs(deltaX) > Math.abs(deltaY) ||
        isNestedScrollable(event.target)
      ) {
        cancelAnimation();
        return;
      }

      if (getMaxScroll() <= 0 || deltaY === 0) {
        return;
      }

      const multiplier =
        deltaMode === 1 ? 16 : deltaMode === 2 ? window.innerHeight : 1;

      const delta = deltaY * multiplier;
      const currentY = window.scrollY;

      // Start from the live position after native scrolling or direction changes.
      if (frameId === null || (targetY - currentY) * delta < 0) {
        targetY = currentY;
        animatedY = currentY;
      }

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
      // Always allow at least the distance requested by the current wheel event.
      const queueLimit = Math.max(MAX_QUEUE, Math.abs(delta));

      targetY = Math.max(
        0,
        Math.min(
          getMaxScroll(),
          Math.max(
            currentY - queueLimit,
            Math.min(currentY + queueLimit, targetY + delta)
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
