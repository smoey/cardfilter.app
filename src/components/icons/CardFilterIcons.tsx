import type { SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement> & {
  filled?: boolean;
};

const BASE_PROPS: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

/** 1. Card Wall — layered precision card deck */
export function IconCardWall(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <rect x="2.5" y="6.5" width="19" height="13" rx="3" />
      <path d="M6 4h12" opacity="0.45" />
      <path d="M2.5 11h19" />
      <path d="M6.5 15.5h4" />
    </svg>
  );
}

/** 2. Practical Tools — precision filter sliders */
export function IconTools(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
      <circle cx="9" cy="7" r="2" fill="currentColor" />
      <circle cx="16" cy="12" r="2" fill="currentColor" />
      <circle cx="11" cy="17" r="2" fill="currentColor" />
    </svg>
  );
}

/** 3. Guides & News — editorial playbook */
export function IconGuides(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5v-13Z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5v-13Z" />
      <path d="M7.5 8h2" opacity="0.55" />
      <path d="M14.5 8h2" opacity="0.55" />
      <path d="M14.5 12h2" opacity="0.55" />
    </svg>
  );
}

/** 4. Net Cost Calculator — precision ledger */
export function IconCalculator(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <rect x="4.5" y="2.5" width="15" height="19" rx="3" />
      <rect x="8" y="6" width="8" height="3.5" rx="1" fill="currentColor" fillOpacity="0.14" />
      <circle cx="8.5" cy="13.5" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="12" cy="13.5" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="13.5" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="17.2" r="0.85" fill="currentColor" stroke="none" />
      <path d="M12 17.2h3.5" />
    </svg>
  );
}

/** 5. Card Compare — dual-card split comparison */
export function IconCompare(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <rect x="2.5" y="4.5" width="8" height="15" rx="2" />
      <rect x="13.5" y="4.5" width="8" height="15" rx="2" />
      <path d="M5.5 9.5h2" opacity="0.6" />
      <path d="M16.5 9.5h2" opacity="0.6" />
      <path d="M5.5 13.5h2" opacity="0.6" />
      <path d="M16.5 13.5h2" opacity="0.6" />
    </svg>
  );
}

/** 6. Bookmark / Saved Favorites */
export function IconBookmark({ filled, ...props }: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path
        d="M6.5 4.5A2 2 0 0 1 8.5 2.5h7a2 2 0 0 1 2 2v16.2a.6.6 0 0 1-.94.5L12 17.9l-4.56 3.3a.6.6 0 0 1-.94-.5V4.5Z"
        fill={filled ? "currentColor" : "none"}
      />
    </svg>
  );
}

/** 7. Spend Loss / Erosion Calculator */
export function IconSpendLoss(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <rect x="3" y="4.5" width="18" height="15" rx="3" />
      <path d="M8.5 15.5 15.5 8.5" />
      <circle cx="9.2" cy="9.2" r="1.2" />
      <circle cx="14.8" cy="14.8" r="1.2" />
    </svg>
  );
}

/** 8. Net Cashback Yield */
export function IconNetCashback(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <ellipse cx="10" cy="7" rx="6" ry="2.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M4 7v5c0 1.38 2.69 2.5 6 2.5s6-1.12 6-2.5V7" />
      <path d="M4 12v5c0 1.38 2.69 2.5 6 2.5 1.2 0 2.31-.15 3.25-.4" />
      <path d="M17.5 19v-5.5m0 0-2 2m2-2 2 2" />
    </svg>
  );
}

/** 9. Deposit & Top-up Arrival Calculator */
export function IconDepositCalc(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path d="M12 3v8.5m0 0-3-3m3 3 3-3" />
      <rect x="3.5" y="13" width="17" height="7.5" rx="2.5" fill="currentColor" fillOpacity="0.1" />
      <circle cx="16.5" cy="16.75" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** 10. Annual Fee Break-Even */
export function IconBreakeven(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path d="M4 19.5h16" />
      <path d="M4 15.5 10 11l4 2.5L20 6" />
      <path d="M4 9.5h16" strokeDasharray="2.5 2.5" opacity="0.45" />
      <circle cx="14" cy="13.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

/** 11. Card BIN Lookup — 6-digit reticle scan */
export function IconBinLookup(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path d="M4 8V6a2 2 0 0 1 2-2h2" />
      <path d="M16 4h2a2 2 0 0 1 2 2v2" />
      <path d="M20 16v2a2 2 0 0 1-2 2h-2" />
      <path d="M8 20H6a2 2 0 0 1-2-2v-2" />
      <rect x="7" y="9" width="10" height="6" rx="1.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M9.5 12h5" />
    </svg>
  );
}

/** 12. No-KYC / Low-KYC Privacy Shield */
export function IconNoKyc(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path
        d="M12 3 4.5 6.2v5.3c0 4.6 3.1 8.4 7.5 9.5 4.4-1.1 7.5-4.9 7.5-9.5V6.2L12 3Z"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path d="m9.2 12.2 2 2 3.8-4" />
    </svg>
  );
}

/** 13. Proof of Address (POA) Document */
export function IconProofOfAddress(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path d="M6 3.5h8l4 4v13a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20.5V5A1.5 1.5 0 0 1 6.5 3.5Z" />
      <path d="M14 3.5v4h4" />
      <path d="M8.5 12h7" />
      <path d="M8.5 15.5h5" />
    </svg>
  );
}

/** 14. Overseas SIM / eSIM Chip */
export function IconOverseasSim(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path d="M7 3.5h6.5L18.5 8v12.5a1.5 1.5 0 0 1-1.5 1.5H7a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 7 3.5Z" />
      <rect x="8.5" y="11" width="7" height="6.5" rx="1.2" fill="currentColor" fillOpacity="0.12" />
      <path d="M12 11v6.5M8.5 14.25h7" opacity="0.65" />
    </svg>
  );
}

/** 15. SMS Verification / OTP Platform */
export function IconSmsVerify(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path
        d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16h-6.5L6 19.5V16H7a2.5 2.5 0 0 1-2.5-2.5v-7Z"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <circle cx="9.2" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="10" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** 16. Theme Sun (1.75px optical precision) */
export function IconThemeSun(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.14" />
      <path d="M12 2.5v2M12 19.5v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2.5 12h2M19.5 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

/** 17. Theme Moon (1.75px optical precision) */
export function IconThemeMoon(props: IconProps) {
  return (
    <svg {...BASE_PROPS} {...props}>
      <path
        d="M20.2 14.3A8.2 8.2 0 0 1 9.7 3.8a8.5 8.5 0 1 0 10.5 10.5Z"
        fill="currentColor"
        fillOpacity="0.14"
      />
    </svg>
  );
}
