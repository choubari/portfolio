"use client";

import { EmojiAsciiAnimation, type EmojiAsciiAnimationProps } from "emoji-ascii/react";
import { cn } from "@/lib/utils";

/**
 * The library renders nothing until the emoji has loaded, so the square it
 * will fill is reserved here. Without it the surrounding text jumps.
 * `min-h-0` keeps the box square inside flex columns.
 */
export function EmojiArt({ className, ...props }: EmojiAsciiAnimationProps) {
  return (
    <div className={cn("aspect-square min-h-0", className)}>
      <EmojiAsciiAnimation onLight size={256} {...props} />
    </div>
  );
}
