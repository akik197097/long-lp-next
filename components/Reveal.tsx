"use client";

import { useEffect, useRef } from "react";

type Variant = "slideUp" | "fade" | "slideLeft" | "slideRight" | "zoomIn";

function getInitialTransform(variant: Variant): string {
  switch (variant) {
    case "slideUp":    return "translateY(20px)";
    case "slideLeft":  return "translateX(-40px)";
    case "slideRight": return "translateX(40px)";
    case "zoomIn":     return "scale(0.9)";
    default:           return "";
  }
}

function getFinalTransform(variant: Variant): string {
  switch (variant) {
    case "slideUp":    return "translateY(0)";
    case "slideLeft":
    case "slideRight": return "translateX(0)";
    case "zoomIn":     return "scale(1)";
    default:           return "";
  }
}

export default function Reveal({
  children,
  delay = 0,
  className,
  variant = "slideUp",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  variant?: Variant;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const initTransform = getInitialTransform(variant);
    const finalTransform = getFinalTransform(variant);
    const hasTransform = initTransform !== "";

    el.style.opacity = "0";
    if (hasTransform) el.style.transform = initTransform;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          const transitions = [`opacity 0.7s ease-out ${delay}s`];
          if (hasTransform) transitions.push(`transform 0.7s ease-out ${delay}s`);
          el.style.transition = transitions.join(", ");
          el.style.opacity = "1";
          if (hasTransform) el.style.transform = finalTransform;
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, variant]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
