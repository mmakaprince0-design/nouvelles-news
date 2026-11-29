"use client";
import { useRef } from "react";

/* Subtle 3D tilt-on-hover. Attach the returned ref to any element;
   it rotates in 3D space toward the cursor and springs back on leave. */
export default function useTilt(strength = 10) {
  const ref = useRef(null);

  function onMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * strength}deg) rotateX(${-y * strength}deg) translateZ(6px)`;
  }

  function onMouseLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0)";
  }

  return { ref, onMouseMove, onMouseLeave };
}