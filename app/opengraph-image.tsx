import { ImageResponse } from "next/og";

export const alt =
  "Mostafa Raslan - Computer Science Student & Frontend Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0D1117",
          padding: "48px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#151B23",
            border: "1px solid #2A3442",
            borderRadius: "16px",
            padding: "56px 60px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "9999px",
                  backgroundColor: "#58A6FF",
                }}
              />
              <span
                style={{
                  fontSize: "24px",
                  fontWeight: 600,
                  color: "#58A6FF",
                  fontFamily: "monospace",
                  letterSpacing: "-0.02em",
                }}
              >
                @Raslan07
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                border: "1px solid #2A3442",
                borderRadius: "8px",
                backgroundColor: "#0D1117",
                padding: "8px 16px",
                fontSize: "18px",
                color: "#9BA7B8",
                fontFamily: "monospace",
              }}
            >
              NFA / Frontend Monograph
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "40px",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "18px",
                maxWidth: "640px",
              }}
            >
              <div
                style={{
                  fontSize: "64px",
                  fontWeight: 700,
                  color: "#EEF2F7",
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                }}
              >
                Mostafa Raslan
              </div>
              <div
                style={{
                  fontSize: "28px",
                  fontWeight: 500,
                  color: "#9BA7B8",
                  lineHeight: 1.35,
                }}
              >
                Computer Science Student &amp; Frontend Engineer
              </div>
            </div>

            <div
              style={{
                position: "relative",
                display: "flex",
                width: "360px",
                height: "176px",
                backgroundColor: "#0D1117",
                border: "1px solid #2A3442",
                borderRadius: "12px",
              }}
            >
              <svg
                width="360"
                height="176"
                viewBox="0 0 360 176"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                }}
              >
                <line
                  x1="18"
                  y1="88"
                  x2="46"
                  y2="88"
                  stroke="#58A6FF"
                  strokeWidth="2.5"
                />
                <polygon points="52,88 43,83 43,93" fill="#58A6FF" />

                <line
                  x1="108"
                  y1="88"
                  x2="152"
                  y2="88"
                  stroke="#58A6FF"
                  strokeWidth="2.5"
                />
                <polygon points="158,88 149,83 149,93" fill="#58A6FF" />

                <line
                  x1="214"
                  y1="88"
                  x2="254"
                  y2="88"
                  stroke="#58A6FF"
                  strokeWidth="2.5"
                />
                <polygon points="260,88 251,83 251,93" fill="#58A6FF" />

                <path
                  d="M 186 58 C 186 24, 212 24, 206 54"
                  fill="none"
                  stroke="#2A3442"
                  strokeWidth="2"
                />
                <polygon points="205,59 201,49 211,52" fill="#2A3442" />
              </svg>

              <div
                style={{
                  position: "absolute",
                  left: "54px",
                  top: "60px",
                  width: "56px",
                  height: "56px",
                  borderRadius: "9999px",
                  border: "2px solid #58A6FF",
                  backgroundColor: "#151B23",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#EEF2F7",
                  fontSize: "18px",
                  fontFamily: "monospace",
                  fontWeight: 600,
                }}
              >
                q0
              </div>

              <div
                style={{
                  position: "absolute",
                  left: "126px",
                  top: "60px",
                  fontSize: "15px",
                  fontFamily: "monospace",
                  color: "#58A6FF",
                }}
              >
                a
              </div>

              <div
                style={{
                  position: "absolute",
                  left: "160px",
                  top: "60px",
                  width: "56px",
                  height: "56px",
                  borderRadius: "9999px",
                  border: "2px solid #2A3442",
                  backgroundColor: "#151B23",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#EEF2F7",
                  fontSize: "18px",
                  fontFamily: "monospace",
                  fontWeight: 600,
                }}
              >
                q1
              </div>

              <div
                style={{
                  position: "absolute",
                  left: "190px",
                  top: "14px",
                  fontSize: "14px",
                  fontFamily: "monospace",
                  color: "#9BA7B8",
                }}
              >
                *
              </div>

              <div
                style={{
                  position: "absolute",
                  left: "232px",
                  top: "60px",
                  fontSize: "15px",
                  fontFamily: "monospace",
                  color: "#58A6FF",
                }}
              >
                b
              </div>

              <div
                style={{
                  position: "absolute",
                  left: "262px",
                  top: "56px",
                  width: "64px",
                  height: "64px",
                  borderRadius: "9999px",
                  border: "2px solid #58A6FF",
                  backgroundColor: "#151B23",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "9999px",
                    border: "2px solid #58A6FF",
                    backgroundColor: "#172B45",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#EEF2F7",
                    fontSize: "18px",
                    fontFamily: "monospace",
                    fontWeight: 600,
                  }}
                >
                  q2
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid #2A3442",
              paddingTop: "24px",
              fontSize: "18px",
              color: "#9BA7B8",
              fontFamily: "monospace",
            }}
          >
            <span>React / Next.js / TypeScript / C++</span>
            <span style={{ color: "#58A6FF" }}>raslan07.vercel.app</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
