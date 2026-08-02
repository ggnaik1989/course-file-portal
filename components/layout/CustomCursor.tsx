"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (isTouch) return;

    const dot = dotRef.current;
    if (!dot) return;

    let x = 0;
    let y = 0;
    let raf = 0;

    function move(e: MouseEvent) {
      x = e.clientX;
      y = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          if (dot) dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
          raf = 0;
        });
      }
    }

    function onOver(e: MouseEvent) {
      const target = e.target as HTMLElement;
      const hoverable = target.closest(
        "a, button, [data-magnetic], input, textarea, [role='button']"
      );
      dot?.classList.toggle("hovering", !!hoverable);
    }

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return <div ref={dotRef} className="cf-cursor hidden md:block" aria-hidden="true" />;
}
