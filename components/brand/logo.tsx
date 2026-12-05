import * as React from "react";
import { SITE_CONFIG } from "@/lib/config";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function BrandLogo({ className, showTagline = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-gradient-to-br from-primary via-primary to-[#521019] text-primary-foreground shadow-sm"
        aria-hidden="true"
      >
        {/* Original auspicious lotus-diamond SVG seal */}
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-7 w-7"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer rotated diamond zari frame */}
          <rect
            x="20"
            y="3.5"
            width="23.3"
            height="23.3"
            rx="2.5"
            transform="rotate(45 20 3.5)"
            stroke="#F5D58B"
            strokeWidth="1.2"
            strokeOpacity="0.85"
          />
          {/* Stylized blooming lotus petals */}
          <path
            d="M20 10C22.4 13.4 23.6 16.5 23.6 19.3C23.6 21.8 22 23.8 20 24.8C18 23.8 16.4 21.8 16.4 19.3C16.4 16.5 17.6 13.4 20 10Z"
            fill="#FFFDF9"
          />
          <path
            d="M15.2 14.5C13.2 16 11.8 18.2 12.2 20.6C12.5 22.7 14.5 24.2 17.2 24.6C15.5 22.8 14.8 20.4 15.2 14.5Z"
            fill="#F5D58B"
          />
          <path
            d="M24.8 14.5C26.8 16 28.2 18.2 27.8 20.6C27.5 22.7 25.5 24.2 22.8 24.6C24.5 22.8 25.2 20.4 24.8 14.5Z"
            fill="#F5D58B"
          />
          {/* Base cradle */}
          <path
            d="M13.5 26.8C15.8 28.2 24.2 28.2 26.5 26.8"
            stroke="#F5D58B"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="20" cy="29.6" r="1.2" fill="#F5D58B" />
        </svg>
      </span>
      <span className="flex flex-col">
        <span className="font-serif text-xl font-bold tracking-tight text-foreground sm:text-2xl leading-none">
          Vivah<span className="text-primary">Biodata</span>
        </span>
        {showTagline && (
          <span className="mt-0.5 text-[11px] font-medium tracking-wide text-muted-foreground">
            {SITE_CONFIG.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
