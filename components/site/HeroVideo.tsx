"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const motionAllowed = () => !window.matchMedia(QUERY).matches;

/** Hero background: optimized still first, generated loop on top once it can play. Pausable; still only under reduced motion. */
export default function HeroVideo({
  poster,
  src,
  alt,
}: {
  poster: string;
  src: string;
  alt: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const allowed = useSyncExternalStore(subscribe, motionAllowed, () => false);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (v.paused) void v.play();
    else v.pause();
  };

  return (
    <>
      <div className="hero__media">
        <Image
          src={poster}
          alt={alt}
          fill
          priority
          sizes="100vw"
          data-source="illustration"
          data-subject="electrician wiring a distribution board"
          style={{ objectFit: "cover", objectPosition: "62% center" }}
        />
        {allowed && (
          <video
            ref={(el) => {
              ref.current = el;
              if (el) {
                // React sets `muted` only as a property; force it on the element too.
                el.muted = true;
                el.defaultMuted = true;
                el.volume = 0;
                el.setAttribute("muted", "");
              }
            }}
            className={`hero__video${playing ? " is-playing" : ""}`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          >
            <source src={src.replace(/\.mp4$/, ".webm")} type="video/webm" />
            <source src={src} type="video/mp4" />
          </video>
        )}
      </div>
      {allowed && (
        <button
          type="button"
          className="hero__pause"
          onClick={toggle}
          aria-label={
            playing ? "Ustavi video v ozadju" : "Predvajaj video v ozadju"
          }
        >
          {playing ? (
            <Pause size={16} aria-hidden="true" />
          ) : (
            <Play size={16} aria-hidden="true" />
          )}
        </button>
      )}
    </>
  );
}
