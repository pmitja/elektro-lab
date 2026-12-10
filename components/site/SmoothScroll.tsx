"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Site-wide smooth scrolling. Off under reduced motion; in-page anchors glide to their target under the fixed header. */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: { offset: -88 },
      stopInertiaOnNavigate: true,
      autoRaf: true,
    });
    window.__lenis = lenis;

    // Landing on /#storitve from another page: glide to the hash once mounted.
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) requestAnimationFrame(() => lenis.scrollTo(target as HTMLElement, { offset: -88, immediate: true }));
    }

    return () => {
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, [pathname]);

  return null;
}
