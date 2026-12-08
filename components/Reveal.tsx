"use client";
import { useEffect, useRef } from "react";

// Content is visible in server HTML; only elements still below the fold are
// hidden, then revealed once. Motion lives in app/animations.css.
export function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node || node.getBoundingClientRect().top < window.innerHeight) return;
    node.dataset.reveal = "out";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.dataset.reveal = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      delete node.dataset.reveal;
    };
  }, []);
  return (
    <div ref={element} className={className}>
      {children}
    </div>
  );
}
