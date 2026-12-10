import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRight, Zap } from "lucide-react";

type BtnProps = {
  href: string;
  children: ReactNode;
  variant?: "amber" | "glass" | "navy";
  size?: "sm";
  className?: string;
};

export function Btn({
  href,
  children,
  variant = "amber",
  size,
  className = "",
}: BtnProps) {
  const cls =
    `btn btn--${variant}${size ? ` btn--${size}` : ""} ${className}`.trim();
  const inner = (
    <>
      <span>{children}</span>
      <span className="btn__box" aria-hidden="true">
        <ArrowUpRight size={18} strokeWidth={2.2} />
      </span>
    </>
  );
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {inner}
    </a>
  );
}

export function Eyebrow({
  children,
  icon,
}: {
  children: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="eyebrow">
      <span className="eyebrow__icon" aria-hidden="true">
        {icon ?? <Zap size={14} strokeWidth={2.4} />}
      </span>
      {children}
    </div>
  );
}

/** The logo's electric pulse line, drawn as a thin glowing trace. */
export function PulseLine({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`line-art ${className}`}
      viewBox="0 0 900 120"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="pulse-fade"
          x1="0"
          x2="900"
          y1="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="currentColor" stopOpacity="0" />
          <stop offset="0.25" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="0.75" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
        <filter id="pulse-glow" x="-10%" y="-60%" width="120%" height="220%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d="M0 64H250l14-22 16 50 16-64 14 46 10-10H620l12-18 14 38 12-26 8 6H900"
        stroke="url(#pulse-fade)"
        strokeWidth="2"
        strokeLinejoin="round"
        filter="url(#pulse-glow)"
      />
    </svg>
  );
}

export function Photo({
  src,
  alt,
  sizes = "(max-width: 980px) 100vw, 50vw",
  priority = false,
  subject,
  source = "stand-in",
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  subject?: string;
  source?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      data-source={source}
      data-subject={subject}
      style={{ objectFit: "cover" }}
    />
  );
}
