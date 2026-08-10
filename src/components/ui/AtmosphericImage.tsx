"use client";

import Image from "next/image";
import { siteImages, type SiteImageKey } from "@/data/images";
import { cn } from "@/lib/utils";

type Props = {
  image: SiteImageKey;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** Decorative when true — hides from assistive tech */
  decorative?: boolean;
  overlay?: "heat" | "cool" | "dark" | "sunrise" | "none";
  mask?: "none" | "organic" | "editorial";
};

const overlays: Record<NonNullable<Props["overlay"]>, string> = {
  none: "transparent",
  heat: "linear-gradient(180deg, rgba(37,34,31,0.35) 0%, rgba(37,34,31,0.72) 100%), linear-gradient(100deg, rgba(182,94,60,0.25), transparent 55%)",
  cool: "linear-gradient(180deg, rgba(26,34,34,0.3) 0%, rgba(37,34,31,0.7) 100%), linear-gradient(110deg, transparent 20%, rgba(111,156,152,0.35) 100%)",
  dark: "linear-gradient(180deg, rgba(37,34,31,0.25) 10%, rgba(37,34,31,0.78) 100%)",
  sunrise:
    "linear-gradient(180deg, rgba(37,34,31,0.2) 0%, rgba(37,34,31,0.65) 100%)",
};

/**
 * Full-bleed atmospheric image layer for heroes and visual sections.
 */
export function HeroImage({
  image,
  className,
  priority = false,
  sizes = "100vw",
  decorative = true,
  overlay = "dark",
}: Props) {
  const asset = siteImages[image];

  return (
    <div
      className={cn("hero-image", className)}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        maxWidth: "100%",
      }}
      aria-hidden={decorative || undefined}
    >
      <Image
        src={asset.src}
        alt={decorative ? "" : asset.alt}
        fill
        priority={priority}
        sizes={sizes}
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      {overlay !== "none" && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background: overlays[overlay],
          }}
        />
      )}
    </div>
  );
}

type FramedProps = {
  image: SiteImageKey;
  className?: string;
  priority?: boolean;
  sizes?: string;
  caption?: string;
};

/** Editorial framed image for content sections */
export function EditorialImage({
  image,
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
  caption,
}: FramedProps) {
  const asset = siteImages[image];

  return (
    <figure
      className={cn("editorial-image", className)}
      style={{ margin: 0, width: "100%", maxWidth: "100%", minWidth: 0 }}
    >
      <div
        className="editorial-frame"
        style={{
          position: "relative",
          aspectRatio: `${asset.width} / ${asset.height}`,
          overflow: "hidden",
          background: "var(--sand)",
          width: "100%",
          maxWidth: "100%",
        }}
      >
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          sizes={sizes}
          style={{ objectFit: "cover" }}
        />
      </div>
      {caption && (
        <figcaption
          style={{
            marginTop: "0.75rem",
            color: "var(--warm-brown)",
            fontSize: "0.95rem",
          }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
