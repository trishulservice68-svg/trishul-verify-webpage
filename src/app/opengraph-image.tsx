import { ImageResponse } from "next/og";

export const alt =
  "Trishul Verify — Trust Begins with Verification. Background verification and employee screening from Mumbai, India.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 44" fill="none" width="96" height="106"><defs><linearGradient id="s" x1="8" y1="4" x2="34" y2="42" gradientUnits="userSpaceOnUse"><stop stop-color="#16284F"/><stop offset="1" stop-color="#0B1630"/></linearGradient><linearGradient id="t" x1="20" y1="9" x2="20" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#5EEAD4"/><stop offset="1" stop-color="#14B8A6"/></linearGradient></defs><path d="M20 2.5 35.5 8.4v13.3c0 9.5-6.4 16.1-15.5 19.3C10.9 37.8 4.5 31.2 4.5 21.7V8.4L20 2.5Z" fill="url(#s)" stroke="rgba(200,165,92,0.55)" stroke-width="1"/><path d="M20 9.5v24M16.4 14.2 20 9.5l3.6 4.7M11.5 13.5v9.3c0 3 2.2 5.2 5.2 5.2h.7M28.5 13.5v9.3c0 3-2.2 5.2-5.2 5.2h-.7" stroke="url(#t)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="33.5" r="1.4" fill="#C8A55C"/></svg>`;

const logoDataUri = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString("base64")}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          background:
            "radial-gradient(circle at 88% 12%, rgba(20,184,166,0.32) 0%, rgba(20,184,166,0) 44%), linear-gradient(135deg, #0B1630 0%, #12244A 55%, #0B1630 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoDataUri} width={78} height={86} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 38,
                fontWeight: 800,
                letterSpacing: 1,
                lineHeight: 1,
              }}
            >
              TRISHUL
            </span>
            <span
              style={{
                marginTop: 8,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: 9,
                color: "#5EEAD4",
                lineHeight: 1,
              }}
            >
              VERIFY
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <span
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 4,
              color: "#5EEAD4",
              textTransform: "uppercase",
            }}
          >
            Background Verification · Mumbai, India
          </span>
          <span
            style={{
              marginTop: 22,
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: -1.5,
            }}
          >
            Make Every Hiring Decision with Confidence.
          </span>
          <span
            style={{
              marginTop: 24,
              fontSize: 26,
              fontWeight: 500,
              color: "#CBD5E1",
            }}
          >
            Trust Begins with Verification.
          </span>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 24,
              fontWeight: 700,
              color: "#0B1630",
              background: "#14B8A6",
              padding: "14px 26px",
              borderRadius: 14,
            }}
          >
            contact@trishulverify.com
          </span>
          <span style={{ fontSize: 24, fontWeight: 600, color: "#94A3B8" }}>
            trishulverify.com
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
