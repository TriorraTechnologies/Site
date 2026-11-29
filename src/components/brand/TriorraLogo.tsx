import React from "react";

interface TriorraMarkProps {
  className?: string;
  size?: number;
}

/**
 * Official TRIORRA TECHNOLOGIES geometric emblem rendered from the brand mark asset.
 */
export function TriorraMark({ className = "", size = 40 }: TriorraMarkProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/triorra-mark.png"
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      className={`object-contain select-none ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

interface TriorraLogoProps {
  showSubtext?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "auto" | "light" | "dark";
  className?: string;
}

/**
 * Official TRIORRA TECHNOLOGIES horizontal lockup (emblem + custom wordmark).
 * Automatically adapts between dark-ink (light surfaces) and white-ink (dark surfaces).
 */
export function TriorraLogo({
  showSubtext = true,
  size = "md",
  variant = "auto",
  className = "",
}: TriorraLogoProps) {
  if (!showSubtext) {
    const iconSize = size === "sm" ? 32 : size === "lg" ? 48 : 40;
    return <TriorraMark size={iconSize} className={className} />;
  }

  const heightPx = size === "sm" ? 34 : size === "lg" ? 48 : 42;
  const widthPx = Math.round(heightPx * (819 / 253));

  if (variant === "dark") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/brand/triorra-lockup-dark.png"
        alt="TRIORRA TECHNOLOGIES"
        width={widthPx}
        height={heightPx}
        className={`w-auto object-contain select-none ${className}`}
        style={{ height: heightPx }}
      />
    );
  }

  if (variant === "light") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/brand/triorra-lockup.png"
        alt="TRIORRA TECHNOLOGIES"
        width={widthPx}
        height={heightPx}
        className={`w-auto object-contain select-none ${className}`}
        style={{ height: heightPx }}
      />
    );
  }

  return (
    <span className={`inline-flex items-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/triorra-lockup.png"
        alt="TRIORRA TECHNOLOGIES"
        width={widthPx}
        height={heightPx}
        className="block w-auto object-contain select-none dark:hidden"
        style={{ height: heightPx }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/brand/triorra-lockup-dark.png"
        alt="TRIORRA TECHNOLOGIES"
        width={widthPx}
        height={heightPx}
        className="hidden w-auto object-contain select-none dark:block"
        style={{ height: heightPx }}
      />
    </span>
  );
}
