import { ImageResponse } from "next/og";
import profile from "@content/profile.json";

// The preview card shown when the site's link is pasted into LinkedIn,
// iMessage, Slack, or email. 1200x630 is the standard size those platforms crop to.
export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#faf9f7",
          padding: "80px 90px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 64,
            height: 6,
            background: "#13456b",
            marginBottom: 44,
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: 78,
            fontWeight: 700,
            color: "#191a1c",
            letterSpacing: "-0.03em",
            lineHeight: 1.05,
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 36,
            color: "#13456b",
            marginTop: 22,
            fontWeight: 600,
          }}
        >
          {profile.title}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 27,
            color: "#6a6a70",
            marginTop: 26,
            maxWidth: 880,
            lineHeight: 1.4,
          }}
        >
          SQL, Excel, and Looker — plus AI tools people at work actually use.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 23,
            color: "#13456b",
            marginTop: 52,
            letterSpacing: "0.08em",
            fontWeight: 600,
          }}
        >
          {profile.eyebrow.toUpperCase()}
        </div>
      </div>
    ),
    { ...size },
  );
}
