import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/data/site";

export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#0B1220",
          backgroundImage:
            "linear-gradient(135deg, #0B1220 0%, #101B35 55%, #0B1220 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 120 120" fill="none">
            <path
              d="M53 16H64L38 64C34 71 36 79 44 84L32 98H22L15 84L53 16Z"
              fill="#2563EB"
            />
            <path
              d="M64 16H68L105 84L98 98H84L65 64C61 57 54 54 46 54L56 36L64 16Z"
              fill="#00D4FF"
            />
            <path
              d="M36 66L54 36L63 52L46 82L79 82L87 98H32L44 82C37 78 33 72 36 66Z"
              fill="#CBD5E1"
            />
            <path
              d="M22 98L30 85H62C68 85 73 81 76 75L84 61L91 74L79 94C76 97 72 98 67 98H22Z"
              fill="#00D4FF"
            />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 30,
                fontWeight: 800,
                letterSpacing: "0.14em",
              }}
            >
              TRIORRA
            </span>
            <span
              style={{
                fontSize: 13,
                letterSpacing: "0.34em",
                color: "#94A3B8",
              }}
            >
              TECHNOLOGIES
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <span
            style={{
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: "#00D4FF",
              textTransform: "uppercase",
            }}
          >
            {SITE_CONFIG.tagline}
          </span>
          <h1
            style={{
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.12,
              margin: 0,
              maxWidth: 920,
            }}
          >
            Engineering Intelligence. Building Tomorrow.
          </h1>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: 24,
            fontSize: 18,
            color: "#CBD5E1",
          }}
        >
          <span>AI &amp; ML &bull; Software &bull; SaaS &bull; Web &amp; Mobile &bull; Automation</span>
          <span style={{ color: "#00D4FF", fontWeight: 700 }}>
            Three Founders. One Vision.
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
