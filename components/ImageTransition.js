"use client";

import { useState, useEffect, useRef } from "react";

export default function ImageTransition({
  src,
  alt = "",
  className = "",
  imgClassName = "",
  sizes,
  priority = false,
  objectFit = "cover",
  objectPosition,
  scale = 1.08,
  duration = 800,
  delay = 0,
  once = true,
}) {
  const [visible, setVisible] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  if (!src) return null;

  const objectFitStyle = { objectFit };
  if (objectPosition) objectFitStyle.objectPosition = objectPosition;

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        sizes={sizes}
        className={`absolute inset-0 w-full h-full ${imgClassName}`}
        style={{
          ...objectFitStyle,
          transform: visible ? "scale(1)" : `scale(${scale})`,
          opacity: visible ? 1 : 0,
          transition: `transform ${duration}ms cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}ms, opacity ${duration}ms cubic-bezier(0.25, 0.1, 0.25, 1) ${delay}ms`,
          willChange: "transform, opacity",
        }}
        loading={priority ? "eager" : "lazy"}
        draggable={false}
        onError={(e) => { e.target.style.display = "none"; }}
      />
    </div>
  );
}
