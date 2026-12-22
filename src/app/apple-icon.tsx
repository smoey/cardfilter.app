import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#09090b",
          borderRadius: 40,
        }}
      >
        <svg
          width="128"
          height="128"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="2"
            y="4"
            width="28"
            height="24"
            rx="7"
            fill="#18181B"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <line
            x1="8"
            y1="11.5"
            x2="24"
            y2="11.5"
            stroke="#FFFFFF"
            strokeOpacity="0.38"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="8"
            y1="16"
            x2="24"
            y2="16"
            stroke="#FFFFFF"
            strokeOpacity="0.38"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="8"
            y1="20.5"
            x2="24"
            y2="20.5"
            stroke="#FFFFFF"
            strokeOpacity="0.38"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="13" cy="11.5" r="2.2" fill="#FFFFFF" />
          <circle cx="20" cy="16" r="2.55" fill="#10B981" />
          <circle cx="11.5" cy="20.5" r="2.2" fill="#FFFFFF" fillOpacity="0.88" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
