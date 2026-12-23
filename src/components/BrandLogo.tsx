import { SITE_CONFIG } from "@/config/site";
import { C_PATH, F_PATH } from "./BrandMark";
import styles from "./BrandLogo.module.css";

const heights = { sm: 24, md: 28, lg: 38 };

interface BrandLogoProps {
  size?: keyof typeof heights;
  showWordmark?: boolean;
  className?: string;
}

export function BrandLogo({ size = "md", showWordmark = true, className = "" }: BrandLogoProps) {
  const height = heights[size];
  const width = showWordmark ? 310 : 64;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} 64`}
      width={width * height / 64}
      height={height}
      role="img"
      aria-label={SITE_CONFIG.brandName}
      className={`${styles.logo} ${className}`}
      fill="currentColor"
    >
      <path className={styles.arc} d={C_PATH} />
      <g className={styles.facet}>
        <path className={styles.inlay} d={F_PATH} />
      </g>
      {showWordmark && (
        <g fillRule="evenodd">
          {/* Card — heavier geometric lettering */}
          <path d="M112 18.8 106 25A10.7 10.7 0 0 0 98 21C84 21 83 44 98 44Q103 44 106.5 39.5L112.5 45.5Q107 52 97.5 52C71 52 71 13 98 13Q107 13 112 18.8Z" />
          <path d="M114 27Q119 22.5 127.5 22.5Q140 22.5 140 35V51H132V48C126 55 113 52.5 113 43C113 34 124 33 132 33Q131 25.5 118.5 32ZM132 38.5C128 38.5 121.5 38.5 121.5 42.5C121.5 47.2 132 46.7 132 39.5Z" />
          <path d="M144 51V23.3H152.5V28Q155.4 21.8 163.5 22.8V31Q153 29 153 39V51Z" />
          <path d="M186 11H195V51H186.5V47.5C178 57 164 50.6 164 37.2C164 24 177.5 18 186 26ZM179.5 30C170.5 30 170.5 44.5 179.5 44.5S188.5 30 179.5 30Z" />
          {/* Filter — lighter strokes with an independent dot */}
          <path d="M200 51V14H223V19H205.5V30H222V35H205.5V51Z" />
          <circle className={styles.dot} cx="229.5" cy="15.5" r="3.5" />
          <path d="M227 24H232V51H227ZM238 11H243V51H238ZM250 17H255V24H262V28.5H255V42Q255 48.5 262 46.4V51Q250 54 250 43V28.5H246V24H250Z" />
          <path d="M290 39H269C270 48 281 50.5 286 44L289.5 46.7C282 56.4 263.7 52.4 263.7 37.7C263.7 19 291.7 17.5 290 39ZM269 35H285C284 25 270.7 25 269 35Z" />
          <path d="M294 51V24H299V28.6Q302 22.6 310 23.5V28.5Q299 27 299 38V51Z" />
        </g>
      )}
    </svg>
  );
}
