"use client";

import { EmojiAsciiAnimation } from "emoji-ascii/react";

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
  className,
}: {
  emoji: string;
  size?: number;
  columns?: number;
  frames?: number;
  className?: string;
}) {
  return (
    <div className={className} aria-hidden="true">
      <EmojiAsciiAnimation
        emoji={emoji}
        columns={columns ?? Math.max(24, Math.round(size / 6.3))}
        color="original"
        effect={["shimmer", "sparkle"]}
        frames={frames}
        style={{ width: size }}
      />
    </div>
  );
}
