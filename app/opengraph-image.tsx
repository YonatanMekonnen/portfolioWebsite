import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const GATE = 700;
const MID = 150;

const wave = (x: number) => MID + Math.sin(x * 0.024) * 62;

function path(from: number, to: number, y: (x: number) => number) {
  let d = "";
  for (let x = from; x <= to; x += 5) d += `${d ? "L" : "M"}${x} ${y(x).toFixed(1)}`;
  return d;
}

const noisy = (n: number) => (x: number) => {
  const amp = Math.pow(1 - x / GATE, 0.55);
  const noise = Math.sin(x * (0.028 + n * 0.004) + n * 4.1) + Math.sin(x * (0.07 + n * 0.005) + n) * 0.6;
  return wave(x) * (1 - amp) + MID * amp + noise * 66 * amp;
};

export default function OpenGraphImage() {
  const { lead, rest } = site.hero.headline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07090a",
          color: "#f2f5f3",
        }}
      >
        <svg width="1200" height="300" viewBox="0 0 1200 300" fill="none">
          {Array.from({ length: 10 }, (_, n) => (
            <path key={n} d={path(0, GATE, noisy(n))} stroke="#f2f5f3" strokeOpacity={0.18 + (n % 4) * 0.06} />
          ))}
          <path d={path(GATE, 1200, wave)} stroke="#ffb224" strokeWidth="4" />
          <path d={`M${GATE} 12V288`} stroke="#f2f5f3" strokeOpacity="0.4" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", padding: "0 64px 56px" }}>
          <div style={{ fontSize: 76, letterSpacing: "-0.04em", lineHeight: 1.05 }}>{lead}</div>
          <div style={{ fontSize: 76, letterSpacing: "-0.04em", lineHeight: 1.05, color: "#9aa3a0" }}>
            {rest.join(" ")}
          </div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#c3cac7" }}>{site.title}</div>
        </div>
      </div>
    ),
    size,
  );
}
