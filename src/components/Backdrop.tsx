import { useEffect, useRef } from "react";

const RING_SPEED = 0.28;
const LIGHT_SPEED = 0.1;

export default function Backdrop() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight * 0.4 };
    const light = { ...pointer };
    const ringAt = { ...pointer };
    let frame = 0;

    const step = () => {
      const lightSpeed = reducedMotion.matches ? 1 : LIGHT_SPEED;
      light.x += (pointer.x - light.x) * lightSpeed;
      light.y += (pointer.y - light.y) * lightSpeed;
      ringAt.x += (pointer.x - ringAt.x) * RING_SPEED;
      ringAt.y += (pointer.y - ringAt.y) * RING_SPEED;
      root.style.setProperty("--light-x", `${light.x}px`);
      root.style.setProperty("--light-y", `${light.y}px`);
      ring.style.translate = `${ringAt.x}px ${ringAt.y}px`;

      const settled = Math.abs(pointer.x - light.x) + Math.abs(pointer.y - light.y) < 0.3;
      frame = settled ? 0 : requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      ring.dataset.visible = "true";
      ring.dataset.large = String(e.target instanceof Element && e.target.closest("a, button, summary") !== null);
      if (!frame) {
        frame = requestAnimationFrame(step);
      }
    };
    const onLeave = () => {
      ring.dataset.visible = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div className="backdrop backdrop-dots" />
      <div className="backdrop backdrop-wash" />
      <div className="backdrop backdrop-lit" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  );
}
