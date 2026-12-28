"use client";

import { useEffect, useRef } from "react";
import { EmojiAsciiAnimation, type EmojiAsciiAnimationProps } from "emoji-ascii/react";
import { cn } from "@/lib/utils";

/**
 * The library's fluid mode shrinks the font until the art fits, which needs
 * 2-4px type in our boxes. Mobile browsers enforce a minimum font size, so the
 * art grew to several times its box and covered the text. Instead it is drawn
 * at a normal size and the whole block is scaled down to fit.
 *
 * The square is reserved up front because the library renders nothing until
 * the emoji has loaded. `min-h-0` keeps it square inside flex columns.
 */
export function EmojiArt({ className, ...props }: EmojiAsciiAnimationProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const artRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const art = artRef.current;
    if (!box || !art) return;
    // offsetWidth ignores transforms, so this is always the unscaled size.
    const fit = () => {
      if (art.offsetWidth) {
        art.style.transform = `scale(${box.clientWidth / art.offsetWidth})`;
      }
    };
    const observer = new ResizeObserver(fit);
    observer.observe(box);
    observer.observe(art);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={boxRef}
      className={cn("relative aspect-square min-h-0 overflow-hidden", className)}
    >
      <div ref={artRef} className="absolute left-0 top-0 w-max origin-top-left">
        <EmojiAsciiAnimation
          onLight
          size={256}
          {...props}
          fluid={false}
          fontSize="16px"
        />
      </div>
    </div>
  );
}
