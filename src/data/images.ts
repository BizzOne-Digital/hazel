/**
 * Atmospheric site imagery.
 * These are abstract environmental visuals — not recipient photography.
 * Replace with approved client photography when available.
 */

export const siteImages = {
  heatAtmosphere: {
    src: "/images/heat-atmosphere.webp",
    alt: "Warm summer light and haze over a quiet rural landscape, suggesting dangerous heat.",
    width: 1536,
    height: 1024,
  },
  coolRelief: {
    src: "/images/cool-relief.webp",
    alt: "Soft cool light and gently moving curtains inside a calm home interior.",
    width: 1536,
    height: 1024,
  },
  shadedHome: {
    src: "/images/shaded-home.webp",
    alt: "A quiet porch in afternoon shade, suggesting shelter and relief from the sun.",
    width: 1536,
    height: 1024,
  },
  airflowLight: {
    src: "/images/airflow-light.webp",
    alt: "Soft beams of cool light suggesting gentle airflow through a dim room.",
    width: 1536,
    height: 1024,
  },
  sunriseShade: {
    src: "/images/sunrise-shade.webp",
    alt: "Sunrise light transitioning into cooler shaded tree canopy across an open landscape.",
    width: 1536,
    height: 1024,
  },
} as const;

export type SiteImageKey = keyof typeof siteImages;
