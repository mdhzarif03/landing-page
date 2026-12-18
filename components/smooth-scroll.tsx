"use client";

import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let frame = 0;

    const canScrollInside = (element: HTMLElement | null, deltaY: number) => {
      while (element && element !== document.body) {
        const style = window.getComputedStyle(element);
        const scrollable = /(auto|scroll|overlay)/.test(style.overflowY);
        if (scrollable && element.scrollHeight > element.clientHeight) {
          const atTop = element.scrollTop <= 0;
          const atBottom = element.scrollTop + element.clientHeight >= element.scrollHeight - 1;
          if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
        }
        element = element.parentElement;
      }
      return false;
    };

    const animate = () => {
      currentY += (targetY - currentY) * 0.11;
      if (Math.abs(targetY - currentY) < 0.5) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        frame = 0;
        return;
      }
      window.scrollTo(0, currentY);
      frame = window.requestAnimationFrame(animate);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || event.deltaY === 0) return;
      const target = event.target instanceof HTMLElement ? event.target : null;
      if (canScrollInside(target, event.deltaY)) return;

      event.preventDefault();
      targetY = Math.max(0, Math.min(
        document.documentElement.scrollHeight - window.innerHeight,
        targetY + event.deltaY
      ));
      if (!frame) {
        currentY = window.scrollY;
        frame = window.requestAnimationFrame(animate);
      }
    };

    const cancelForDirectInput = () => {
      targetY = window.scrollY;
      currentY = window.scrollY;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", cancelForDirectInput, { passive: true });
    window.addEventListener("keydown", cancelForDirectInput);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", cancelForDirectInput);
      window.removeEventListener("keydown", cancelForDirectInput);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
