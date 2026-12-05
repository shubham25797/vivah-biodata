import * as React from "react";

export type SacredSymbolId =
  | "ganesh"
  | "om"
  | "crescent"
  | "cross"
  | "khanda"
  | "jain"
  | "dharma"
  | "kalash"
  | "none";

interface SymbolProps {
  symbol: SacredSymbolId;
  color?: string;
  className?: string;
}

/**
 * 100% original geometric & calligraphic vector motifs — zero copyrighted images.
 */
export function SacredSymbol({
  symbol,
  color = "currentColor",
  className = "h-7 w-7",
}: SymbolProps) {
  if (symbol === "none") return null;

  switch (symbol) {
    case "ganesh":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-label="Auspicious Ganesh Motif"
        >
          {/* Minimal calligraphic Shree Ganesh trunk & tilak line motif */}
          <path
            d="M18 11C21 9 27 9 30 11"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M20 14.5C22 13.3 26 13.3 28 14.5"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="24" cy="17.5" r="1.5" fill={color} />
          {/* Stylized ears & trunk curve */}
          <path
            d="M17 20C12 19 10 23 12 27C13.5 29.5 16.5 29 18 27"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M31 20C36 19 38 23 36 27C34.5 29.5 31.5 29 30 27"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M21 20.5C21 26 20.5 31.5 24.5 34.5C27.5 36.7 31 35 30.5 32C30.2 30.2 28 30.4 27.8 31.8"
            stroke={color}
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="23" r="1.2" fill={color} />
          <circle cx="28.5" cy="23" r="1.2" fill={color} />
        </svg>
      );

    case "om":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-label="Om Symbol"
        >
          <circle
            cx="24"
            cy="24"
            r="20"
            stroke={color}
            strokeWidth="1.4"
            strokeDasharray="3 2"
          />
          <text
            x="24"
            y="31"
            textAnchor="middle"
            fill={color}
            fontSize="22"
            fontFamily="serif"
            fontWeight="700"
          >
            ॐ
          </text>
        </svg>
      );

    case "crescent":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-label="Crescent and Star Motif"
        >
          <path
            d="M28.5 12.5C21.6 13.3 16.5 19.2 17.2 26.2C17.9 33.1 24.1 38.1 31 37.1C25.5 39.2 19 37.3 15.5 32.3C11.8 27 12.6 19.6 17.4 15.2C20.5 12.4 24.6 11.5 28.5 12.5Z"
            fill={color}
          />
          <path
            d="M31 18L32.3 21.1L35.6 21.4L33.1 23.6L33.8 26.8L31 25.1L28.2 26.8L28.9 23.6L26.4 21.4L29.7 21.1L31 18Z"
            fill={color}
          />
        </svg>
      );

    case "cross":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-label="Cross Motif"
        >
          <path
            d="M24 9V39M14 19H34"
            stroke={color}
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="24" cy="9" r="1.8" fill={color} />
          <circle cx="24" cy="39" r="1.8" fill={color} />
          <circle cx="14" cy="19" r="1.8" fill={color} />
          <circle cx="34" cy="19" r="1.8" fill={color} />
        </svg>
      );

    case "khanda":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-label="Ik Onkar / Sikh Motif"
        >
          <circle cx="24" cy="23" r="8.5" stroke={color} strokeWidth="2.1" />
          <path
            d="M24 9V39"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M16 14C11.5 18.5 11.5 27.5 16 33.5M32 14C36.5 18.5 36.5 27.5 32 33.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "jain":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-label="Jain Auspicious Lotus Motif"
        >
          <path
            d="M24 10L27.5 18.5L36 22L27.5 25.5L24 34L20.5 25.5L12 22L20.5 18.5L24 10Z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="22" r="3" fill={color} />
          <path
            d="M17 37C20.5 39 27.5 39 31 37"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "dharma":
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-label="Dharma Wheel Motif"
        >
          <circle cx="24" cy="24" r="13" stroke={color} strokeWidth="2.2" />
          <circle cx="24" cy="24" r="3.5" stroke={color} strokeWidth="2" />
          <path
            d="M24 8V40M8 24H40M12.7 12.7L35.3 35.3M35.3 12.7L12.7 35.3"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "kalash":
    default:
      return (
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-label="Auspicious Lotus Motif"
        >
          <path
            d="M24 11C27.5 15.8 29 20 29 24C29 27.5 26.8 30.2 24 31.5C21.2 30.2 19 27.5 19 24C19 20 20.5 15.8 24 11Z"
            stroke={color}
            strokeWidth="2"
          />
          <path
            d="M18.5 17C14.2 19 12.5 22.8 13.5 26.5C14.3 29.3 17.5 31 21 31.4"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M29.5 17C33.8 19 35.5 22.8 34.5 26.5C33.7 29.3 30.5 31 27 31.4"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M15 35.5C19 37.5 29 37.5 33 35.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function CornerFiligree({
  color = "currentColor",
  className = "h-8 w-8",
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path
        d="M2 38V12C2 6.477 6.477 2 12 2H38"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7 32V14C7 10.134 10.134 7 14 7H32"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
      <circle cx="13" cy="13" r="2.2" fill={color} />
      <path
        d="M18 13C21 13 22 10 25 10M13 18C13 21 10 22 10 25"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
