"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity
} from "motion/react";

const revealEase = [0.22, 1, 0.36, 1] as const;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

export function Reveal({
  children,
  className,
  delay = 0
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = usePrefersReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: revealEase }}
    >
      {children}
    </motion.div>
  );
}

const noiseRows = [
  ["the feed", "12 new posts"],
  ["a hot take", "already forgotten"],
  ["sponsored", "scroll past"],
  ["a reply", "more noise"],
  ["a repost", "not yours"],
  ["one post", "worth it"]
] as const;

export function SignalHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"]
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.35
  });
  const dashOffset = useTransform(smoothProgress, [0.08, 0.72], [1, 0]);
  const noiseOpacity = useTransform(smoothProgress, [0.05, 0.6], [1, 0.22]);
  const pillOpacity = useTransform(smoothProgress, [0.24, 0.62], [0, 1]);
  const pillY = useTransform(smoothProgress, [0.24, 0.62], [18, 0]);

  return (
    <div ref={stageRef} className="signal-stage" aria-hidden="true">
      <div className="hero-glow" />
      <motion.div
        className="signal-noise"
        style={reduce ? undefined : { opacity: noiseOpacity }}
      >
        {noiseRows.map(([label, meta]) => (
          <div key={label} className="signal-noise-row">
            <span>{label}</span>
            <span>{meta}</span>
          </div>
        ))}
      </motion.div>

      <svg className="signal-svg" viewBox="0 0 600 360" preserveAspectRatio="none">
        <path
          className="signal-path-base"
          d="M 10 282 C 140 282 170 86 300 172 S 470 58 590 92"
        />
        <motion.path
          className="signal-path"
          d="M 10 282 C 140 282 170 86 300 172 S 470 58 590 92"
          pathLength={1}
          style={{ strokeDasharray: 1, strokeDashoffset: reduce ? 0 : dashOffset }}
        />
      </svg>

      <motion.div
        className="signal-pill"
        style={reduce ? undefined : { opacity: pillOpacity, y: pillY }}
      >
        <span className="signal-pill-dot" />
        <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted-foreground">
          one clear call
        </span>
        <strong>COMMENT</strong>
      </motion.div>
    </div>
  );
}

export function VelocityMarquee({ text }: { text: string }) {
  const baseX = useMotionValue(0);
  const groupRef = useRef<HTMLDivElement>(null);
  const direction = useRef(1);
  const reduce = usePrefersReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 80, stiffness: 200 });
  const velocityFactor = useTransform(smoothVelocity, [-1000, 0, 1000], [-5, 0, 5], {
    clamp: false
  });

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const width = groupRef.current?.offsetWidth ?? 0;
    if (!width) return;

    const factor = velocityFactor.get();
    if (factor < -0.12) direction.current = -1;
    else if (factor > 0.12) direction.current = 1;

    const moveBy = direction.current * 0.08 * delta * (1 + Math.abs(factor));
    let next = (baseX.get() + moveBy) % width;
    if (next > 0) next -= width;
    baseX.set(next);
  });

  if (reduce) {
    return (
      <div className="marquee-viewport border-y border-[var(--hairline)]">
        <p className="marquee-group justify-center">{text}</p>
      </div>
    );
  }

  return (
    <>
      <span className="sr-only">{text}</span>
      <div className="marquee-viewport border-y border-[var(--hairline)]" role="presentation">
        <motion.div className="marquee-track" style={{ x: baseX }}>
          <div ref={groupRef} className="marquee-group">
            <span>{text}</span>
            <span>{text}</span>
            <span>{text}</span>
          </div>
          <div className="marquee-group" aria-hidden="true">
            <span>{text}</span>
            <span>{text}</span>
            <span>{text}</span>
          </div>
        </motion.div>
      </div>
    </>
  );
}

export function TiltCard({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-120, 120], [8, -8]), {
    damping: 20,
    stiffness: 180
  });
  const rotateY = useSpring(useTransform(x, [-120, 120], [-8, 8]), {
    damping: 20,
    stiffness: 180
  });

  function onMove(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - bounds.left - bounds.width / 2);
    y.set(event.clientY - bounds.top - bounds.height / 2);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
}

export function MagneticLink({
  href,
  children,
  className
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const reduce = usePrefersReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 20, stiffness: 300 });
  const springY = useSpring(y, { damping: 20, stiffness: 300 });

  function onMove(event: MouseEvent<HTMLSpanElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.22);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.22);
  }

  function onLeave() {
    x.set(0);
    y.set(0);
  }

  if (reduce) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <motion.span
      className="inline-block"
      style={{ x: springX, y: springY }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <Link href={href} className={className}>
        {children}
      </Link>
    </motion.span>
  );
}
