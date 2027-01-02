import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Falcon Gulf Men’s Salon & Spa — premium grooming and wellness";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [shopPhoto, falconLogo] = await Promise.all([
    readFile(join(process.cwd(), "public", "falcon shop.png")),
    readFile(join(process.cwd(), "public", "falconlogo.png")),
  ]);

  const shopSrc = `data:image/png;base64,${shopPhoto.toString("base64")}`;
  const logoSrc = `data:image/png;base64,${falconLogo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        backgroundColor: "#101018",
        color: "#F6F1E8",
      }}
    >
      <img
        src={shopSrc}
        alt=""
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "56%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 55%",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, #101018 0%, #101018 31%, rgba(16,16,24,0.94) 43%, rgba(16,16,24,0.45) 69%, rgba(16,16,24,0.08) 100%)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "relative",
          flexDirection: "column",
          justifyContent: "center",
          width: 640,
          paddingLeft: 76,
          paddingRight: 34,
        }}
      >
        <img
          src={logoSrc}
          alt="Falcon Gulf Men’s Salon & Spa"
          style={{ width: 430, height: 84, objectFit: "contain", objectPosition: "left center" }}
        />
        <div
          style={{
            display: "flex",
            width: 68,
            height: 3,
            marginTop: 38,
            backgroundColor: "#C6AA7D",
          }}
        />
        <div
          style={{
            display: "flex",
            marginTop: 23,
            color: "#D2B784",
            fontSize: 17,
            fontWeight: 600,
            letterSpacing: 4,
          }}
        >
          PREMIUM GROOMING &amp; WELLNESS
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 18,
            color: "#F6F1E8",
            fontSize: 34,
            fontWeight: 500,
            letterSpacing: 0.5,
          }}
        >
          Your Style. Your Standard.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 30,
          top: 30,
          right: 30,
          bottom: 30,
          border: "1px solid rgba(198,170,125,0.45)",
        }}
      />
    </div>,
    size,
  );
}
