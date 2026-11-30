"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/site/motion";

export function SiteVideo({ className = "" }: { className?: string }) {
  const reduce = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduce) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <div className={`site-video ${className}`.trim()}>
      {reduce ? (
        <Image
          className="site-video-media"
          src="/marketing/video-poster.svg"
          alt=""
          width={1280}
          height={720}
          unoptimized
        />
      ) : (
        <video
          ref={videoRef}
          className="site-video-media"
          src="/marketing/veltrith-explainer.mp4"
          poster="/marketing/video-poster.svg"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
      )}
      <span className="site-video-note">
        Short muted explainer · no live feed
      </span>
    </div>
  );
}
