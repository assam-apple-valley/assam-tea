"use client";

import { useEffect, useRef } from "react";

const clips = {
  "landing-hero": "hero-secondary.png",
  sourcing: "sourcing.png",
  "about-sourcing": "about-sourcing.png",
  processing: "processing.png",
  testing: "testing.png",
  packaging: "packaging.png",
  distributor: "distributor.png",
  "loose-leaf": "loose-leaf.png",
  "hot-tea": "hot-tea.png",
} as const;

export function PrototypeVideo({
  clip,
  className,
  label,
}: {
  clip: keyof typeof clips;
  className: string;
  label?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      if (motion.matches) video.pause();
      else void video.play().catch(() => {});
    };

    updatePlayback();
    motion.addEventListener("change", updatePlayback);
    return () => motion.removeEventListener("change", updatePlayback);
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      src={`/figma/video/${clip}.mp4`}
      poster={`/figma/${clips[clip]}`}
      muted
      playsInline
      loop
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
