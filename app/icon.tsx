import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050505",
          borderRadius: "8px",
          border: "1.5px solid #007BA7",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "14px",
            height: "14px",
            borderRadius: "9999px",
            border: "2px solid #00A6D6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "5px",
              height: "5px",
              borderRadius: "9999px",
              background: "#FF2D75",
            }}
          />
        </div>
      </div>
    ),
    { ...size }
  );
}
