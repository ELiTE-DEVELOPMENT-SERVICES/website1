import { useMemo, useState, type CSSProperties } from "react";
import { useReducedMotion } from "framer-motion";
import { site } from "../data/site";

/**
 * Cinematic layered background: looping video (with banner poster + graceful
 * error fallback), animated aurora orbs, grid, noise and falling specks.
 * Fully disabled for prefers-reduced-motion.
 */
export function Background({
  video = false,
  banner = false,
  intensity = 1,
}: {
  video?: boolean;
  banner?: boolean;
  intensity?: number;
}) {
  const reduce = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);
  const [bannerFailed, setBannerFailed] = useState(false);

  const specks = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => {
        const seed = (i * 137.5) % 100;
        return {
          left: `${seed}%`,
          size: 2 + ((i * 7) % 3),
          duration: 11 + ((i * 13) % 14),
          delay: -((i * 17) % 20),
          drift: `${((i * 11) % 7) - 3}vw`,
          opacity: 0.25 + ((i * 3) % 5) * 0.12,
        };
      }),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {banner && !bannerFailed && (
        <img
          src={site.banner}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center opacity-45"
          loading="eager"
          onError={() => setBannerFailed(true)}
        />
      )}
      {banner && bannerFailed && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 18% 30%, rgba(56,189,248,0.35), transparent 60%), radial-gradient(ellipse 65% 55% at 82% 25%, rgba(236,72,153,0.32), transparent 60%), radial-gradient(ellipse 80% 60% at 50% 90%, rgba(139,92,246,0.35), transparent 65%), linear-gradient(180deg, #150a30, #07030f)",
          }}
        />
      )}
      {video && !reduce && !videoFailed && (
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-30 saturate-[0.85]"
          src={site.heroVideo}
          poster={site.banner}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,3,15,0.55) 0%, rgba(11,6,24,0.78) 45%, #07030f 100%)",
          opacity: intensity,
        }}
      />
      <div className="aurora-orb -top-32 -left-32 h-96 w-96 bg-sky-500/25" />
      <div
        className="aurora-orb top-1/3 -right-40 h-[28rem] w-[28rem] bg-fuchsia-600/20"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="aurora-orb -bottom-40 left-1/3 h-80 w-80 bg-violet-600/25"
        style={{ animationDelay: "-12s" }}
      />
      <div className="bg-grid absolute inset-0" />
      <div className="bg-noise absolute inset-0 opacity-[0.05]" />
      {!reduce &&
        specks.map((s, i) => (
          <span
            key={i}
            className="speck"
            style={
              {
                left: s.left,
                width: s.size,
                height: s.size,
                animationDuration: `${s.duration}s`,
                animationDelay: `${s.delay}s`,
                "--speck-drift": s.drift,
                "--speck-opacity": s.opacity,
              } as CSSProperties
            }
          />
        ))}
    </div>
  );
}
