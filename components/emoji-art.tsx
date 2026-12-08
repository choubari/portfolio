"use client";

import { EmojiAsciiAnimation, type EmojiAsciiAnimationProps } from "emoji-ascii/react";

/**
 * Animated ASCII emoji (https://www.npmjs.com/package/emoji-ascii).
 * `size` is the rendered width in px; columns scale with it so the
 * character density stays readable at small sizes.
 */
export function EmojiArt({
  emoji,
  size = 160,
  columns,
  frames = 80,
  color = "original",
  effect = ["shimmer", "sparkle"],
  options,
  className,
}: {
  emoji: string;
  size?: number;
  columns?: number;
  frames?: number;
  /** "original" keeps emoji colours; { mono } draws everything in one colour. */
  color?: EmojiAsciiAnimationProps["color"];
  effect?: EmojiAsciiAnimationProps["effect"];
  /** Extra emoji-ascii options (charset, ramp, onLight, fps…). */
  options?: Partial<EmojiAsciiAnimationProps>;
  className?: string;
}) {
  return (
    <div className={className} aria-hidden="true">
      <EmojiAsciiAnimation
        emoji={emoji}
        columns={columns ?? Math.max(24, Math.round(size / 6.3))}
        color={color}
        effect={effect}
        frames={frames}
        {...options}
        style={{ width: size }}
      />
    </div>
  );
}
