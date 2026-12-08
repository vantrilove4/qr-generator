import { ImageResponse } from "next/og";

export const runtime = "edge";

const articleLabels: Record<string, string> = {
  "qrcode-la-gi": "QR BASICS",
  "cach-tao-ma-qr-wifi": "WI-FI QR",
  "quet-ma-qr-tren-dien-thoai": "PHONE SCAN",
  "ma-qr-co-an-toan-khong": "QR SAFETY",
  "cach-tao-ma-qr-zalo": "ZALO QR",
  "cach-tao-ma-qr-facebook": "FACEBOOK QR",
  "cach-tao-ma-qr-thanh-toan-ngan-hang": "VIETQR",
  "qr-dong-va-qr-tinh-khac-nhau-the-nao": "STATIC / TRACKED",
  "cach-tao-ma-qr-google-maps": "MAPS QR",
  "cach-tao-ma-qr-pdf": "PDF QR",
  "cach-tao-ma-qr-danh-thiep-vcard": "VCARD QR",
  "nhung-loi-thuong-gap-khi-quet-ma-qr": "SCAN FIXES",
  "rut-gon-link-la-gi": "SHORT LINKS",
  "cach-rut-gon-link": "SHORT LINK GUIDE",
  "rut-gon-link-cho-ma-qr": "QR + SHORT LINK",
  "link-rut-gon-co-an-toan-khong": "LINK SAFETY",
  "link-rut-gon-co-het-han-khong": "LINK LIFETIME",
};

function labelForPath(path: string) {
  const normalized = path.replace(/^\/en(?=\/|$)/, "");
  if (normalized === "/" || normalized === "") return "QR CODE TOOLS";
  if (normalized === "/generate") return "CREATE QR";
  if (normalized === "/scan") return "SCAN QR";
  if (normalized === "/shorten") return "SHORTEN LINKS";
  if (normalized === "/blog") return "QRFREE GUIDES";
  if (normalized.startsWith("/blog/")) {
    return articleLabels[normalized.split("/").pop() ?? ""] ?? "QR GUIDE";
  }
  if (normalized === "/about") return "ABOUT QRFREE";
  if (normalized === "/contact") return "CONTACT";
  if (normalized === "/privacy") return "PRIVACY";
  if (normalized === "/terms") return "TERMS";
  return "QRFREE TOOL";
}

function colorForPath(path: string) {
  const lowerPath = path.toLowerCase();
  if (lowerPath.includes("safety") || lowerPath.includes("an-toan") || lowerPath.includes("privacy")) {
    return { main: "#fbbf24", secondary: "#f97316" };
  }
  if (lowerPath.includes("wifi")) return { main: "#34d399", secondary: "#22d3ee" };
  if (lowerPath.includes("scan") || lowerPath.includes("quet")) return { main: "#60a5fa", secondary: "#818cf8" };
  if (lowerPath.includes("short") || lowerPath.includes("link") || lowerPath.includes("rut-gon")) {
    return { main: "#c084fc", secondary: "#818cf8" };
  }
  return { main: "#22d3ee", secondary: "#818cf8" };
}

function hashPath(path: string) {
  let hash = 2166136261;
  for (let index = 0; index < path.length; index += 1) {
    hash ^= path.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const path = (url.searchParams.get("path") ?? "/").slice(0, 180);
  const locale = url.searchParams.get("locale") === "en" ? "en" : "vi";
  const label = labelForPath(path);
  const accent = colorForPath(path);
  const seed = hashPath(`${locale}:${path}`);
  const matrix = Array.from({ length: 9 }, (_, row) =>
    Array.from({ length: 9 }, (_, column) => {
      const position = row * 9 + column;
      const bit = ((seed >>> (position % 24)) ^ (position * 2654435761)) & 1;
      const isFinderCorner =
        (row < 3 && column < 3) ||
        (row < 3 && column > 5) ||
        (row > 5 && column < 3);
      return isFinderCorner ? (row === 1 || column === 1 ? 1 : 0) : bit;
    }),
  );

  const response = new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          position: "relative",
          overflow: "hidden",
          color: "#f8fafc",
          background: "linear-gradient(120deg, #020617 0%, #0b1830 58%, #111331 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -110,
            top: -185,
            width: 500,
            height: 500,
            borderRadius: 250,
            background: `${accent.main}22`,
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 140,
            bottom: -270,
            width: 560,
            height: 560,
            borderRadius: 280,
            border: `1px solid ${accent.secondary}33`,
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            width: 720,
            padding: "56px 0 50px 66px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 15,
                border: `1px solid ${accent.main}88`,
                background: `${accent.main}1a`,
                color: accent.main,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 23,
                fontWeight: 900,
              }}
            >
              QR
            </div>
            <div style={{ display: "flex", fontSize: 28, fontWeight: 800, letterSpacing: -1 }}>
              QR<span style={{ color: accent.main }}>Free</span>
            </div>
            <div
              style={{
                marginLeft: "auto",
                border: `1px solid ${accent.main}55`,
                background: `${accent.main}14`,
                color: accent.main,
                borderRadius: 999,
                padding: "10px 16px",
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: 1.2,
              }}
            >
              QRFREE.IO.VN
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 95,
              maxWidth: 650,
            }}
          >
            <div style={{ color: accent.main, fontSize: 17, fontWeight: 800, letterSpacing: 3 }}>
              FREE ONLINE TOOL
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 20,
                fontSize: 52,
                lineHeight: 1.05,
                fontWeight: 900,
                letterSpacing: -1.5,
                color: "#ffffff",
              }}
            >
              {label}
            </div>
            <div style={{ display: "flex", marginTop: 22, fontSize: 21, color: "#a9bbd4" }}>
              CREATE  ·  SCAN  ·  SHARE
            </div>
          </div>

          <div style={{ display: "flex", marginTop: "auto", fontSize: 15, color: "#7f91aa" }}>
            Fast tools for QR Codes and links
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            right: 78,
            top: 132,
            width: 350,
            height: 366,
            padding: 25,
            borderRadius: 32,
            border: "1px solid #ffffff22",
            background: "linear-gradient(145deg, #ffffff12 0%, #ffffff05 100%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 24px 80px #00000055",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 5,
              padding: 15,
              borderRadius: 24,
              background: "#ffffff",
              boxShadow: `0 0 50px ${accent.main}33`,
            }}
          >
            {matrix.map((row, rowIndex) => (
              <div key={rowIndex} style={{ display: "flex", gap: 5 }}>
                {row.map((filled, columnIndex) => (
                  <div
                    key={columnIndex}
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: 4,
                      background: filled ? "#101827" : "#e8eef6",
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: 20,
              padding: "10px 18px",
              borderRadius: 999,
              background: `${accent.main}20`,
              color: accent.main,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 1,
            }}
          >
            {label}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );

  response.headers.set("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
  response.headers.set("X-Content-Type-Options", "nosniff");
  return response;
}
