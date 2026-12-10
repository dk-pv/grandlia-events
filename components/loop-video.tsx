"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Source = { src: string; media?: string };

/**
 * A muted, decorative film over its poster (the poster is a next/image the parent renders underneath, so it stays the
 * LCP element and the page never waits for video). Nothing downloads until the film is on screen; it pauses off screen,
 * and never plays for reduced motion or Save-Data, where the poster simply stays. The film fades in on its first frame.
 */
export function LoopVideo({ sources, className }: { sources: Source[]; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!video || saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
      data-playing={playing}
      className={cn("loop-video", className)}
    >
      {sources.map((s) => (
        <source key={s.src} src={s.src} media={s.media} type="video/mp4" />
      ))}
    </video>
  );
}
