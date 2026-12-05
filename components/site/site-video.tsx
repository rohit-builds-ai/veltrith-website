"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { usePrefersReducedMotion } from "@/components/site/motion";

export function SiteVideo({ className = "" }: { className?: string }) {
  const reduce = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    void videoRef.current?.play().catch(() => undefined);
  }, [playing]);

  return (
    <div className={`site-video ${className}`.trim()}>
      {reduce || !playing ? (
        <>
          <Image
            className="site-video-media"
            src="/marketing/video-poster.svg"
            alt="A laptop showing a Veltrith draft beside a feed post"
            width={1280}
            height={720}
            unoptimized
          />
          {!reduce ? (
            <button
              type="button"
              className="site-video-play"
              aria-label="Play the 30-second Veltrith explainer"
              onClick={() => setPlaying(true)}
            >
              <Play className="size-5" fill="currentColor" aria-hidden="true" />
              <span>Watch the 30-second explainer</span>
            </button>
          ) : null}
        </>
      ) : (
        <video
          ref={videoRef}
          className="site-video-media"
          src="/marketing/veltrith-explainer.mp4"
          poster="/marketing/video-poster.svg"
          controls
          playsInline
          preload="metadata"
        />
      )}
      <p className="site-video-caption">
        Example flow — no account or feed data shown.
        <Link href="/docs#how-it-works" className="site-video-transcript">
          Read the transcript
        </Link>
      </p>
    </div>
  );
}
