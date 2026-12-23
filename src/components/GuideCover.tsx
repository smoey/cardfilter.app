import { C_PATH, F_PATH } from "./BrandMark";

// Stacked cards with fine, banknote-style linework. No external image requests.
export function GuideCover() {
  return (
    <svg viewBox="0 0 440 282" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="guide-face" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e3fff1" />
          <stop offset=".55" stopColor="#74dfb2" />
          <stop offset="1" stopColor="#2eab8c" />
        </linearGradient>
        <linearGradient id="guide-metal" x2="1" y2=".8">
          <stop stopColor="#ae8346" />
          <stop offset=".44" stopColor="#fff0b9" />
          <stop offset="1" stopColor="#b5844e" />
        </linearGradient>
        <clipPath id="guide-trim">
          <rect width="232" height="146" rx="15" />
        </clipPath>
      </defs>
      <g
        stroke="#93efc7"
        strokeWidth=".65"
        opacity=".32"
        transform="rotate(-21 220 141)"
      >
        {[127, 151, 183, 217, 256].map((r) => (
          <ellipse key={r} cx="220" cy="141" rx={r} ry={r * 0.53} />
        ))}
        <circle cx="403" cy="141" r="4" fill="#ffeca7" stroke="none" />
        <circle cx="69" cy="141" r="3" fill="#8effce" />
      </g>
      <g transform="translate(132 93) rotate(10 116 73)">
        <rect width="232" height="146" rx="15" fill="url(#guide-metal)" />
        <path d="M0 26H232V50H0Z" fill="#533c25" opacity=".75" />
      </g>
      <g transform="translate(87 78) rotate(-21 116 73)">
        <rect x="1" y="4" width="232" height="146" rx="15" fill="#051c1b" />
        <rect
          width="232"
          height="146"
          rx="15"
          fill="#0b3933"
          stroke="#72cfa9"
        />
        <path d="M20 124H96M20 116H64" stroke="#93b8a8" strokeWidth="3" />
      </g>
      <g transform="translate(97 43) rotate(-9 116 73)">
        <rect y="5" width="232" height="146" rx="15" fill="#093e35" />
        <rect
          width="232"
          height="146"
          rx="15"
          fill="url(#guide-face)"
          stroke="#cdffdf"
        />
        <g
          clipPath="url(#guide-trim)"
          stroke="#065a42"
          strokeWidth=".65"
          opacity=".46"
        >
          {Array.from({ length: 32 }, (_, i) => (
            <ellipse
              key={i}
              cx="188"
              cy="80"
              rx="50"
              ry="106"
              transform={`rotate(${i * 5.625} 188 80)`}
            />
          ))}
        </g>
        <g transform="translate(18 16) scale(.47)" fill="#073e35">
          <path d={C_PATH} />
          <path d={F_PATH} />
        </g>
        <rect
          x="20"
          y="65"
          width="34"
          height="25"
          rx="5"
          fill="url(#guide-metal)"
          stroke="#926e35"
        />
        <path
          d="M20 73H31M20 82H31M43 73H54M43 82H54M31 65V90M43 65V90"
          stroke="#805626"
          opacity=".6"
        />
        <path
          d="M20 119H66M20 126H98"
          stroke="#115a46"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M344 20Q345 41 363 42Q345 43 344 64Q343 43 325 42Q343 41 344 20M68 208Q69 220 80 221Q69 222 68 234Q67 222 56 221Q67 220 68 208"
        fill="#fff3ce"
      />
    </svg>
  );
}
