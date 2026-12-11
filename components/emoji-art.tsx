"use client";

import { EmojiAsciiAnimation, type EmojiAsciiAnimationProps } from "emoji-ascii/react";

export function EmojiArt(props: EmojiAsciiAnimationProps) {
  return <EmojiAsciiAnimation onLight size={256} {...props} />;
}
