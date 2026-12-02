"use client";
import { useEffect, useRef } from "react";

// Keep content readable during server rendering and when JavaScript is disabled.
export function Reveal({ children }: { children: React.ReactNode }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    let disposed = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Load the animation engine only when a reveal actually enters the viewport.
          void import("framer-motion/dom/mini").then(({ animate }) => {
          if (!disposed)
            animate(
              node,
              {
                opacity: [0.85, 1],
                transform: ["translateY(10px)", "translateY(0)"],
              },
              { duration: 0.6 },
            );
        });
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => {
      disposed = true;
      observer.disconnect();
    };
  }, []);
  return <div ref={element}>{children}</div>;
}
