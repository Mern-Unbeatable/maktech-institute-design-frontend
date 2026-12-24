import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * OpenGraph Image Technical Placeholder.
 * Zero visual branding invented.
 * TODO: design from Figma when brand visual identity is supplied.
 */
export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#171717",
        color: "#ffffff",
        fontFamily: "sans-serif",
        padding: "48px",
      }}
    >
      <div style={{ fontSize: 60, fontWeight: "bold", marginBottom: 16 }}>MAKTECH Institute</div>
      <div style={{ fontSize: 26, color: "#a3a3a3", textAlign: "center" }}>
        {locale === "bn"
          ? "শীর্ষস্থানীয় প্রযুক্তি ও বৃত্তিমূলক প্রশিক্ষণ প্রতিষ্ঠান"
          : "Premier Technology & Vocational Training Institute"}
      </div>
      <div style={{ fontSize: 16, color: "#737373", marginTop: 32 }}>
        {/* TODO: design from Figma */}
        [OpenGraph Image Technical Placeholder]
      </div>
    </div>,
    {
      ...size,
    },
  );
}
