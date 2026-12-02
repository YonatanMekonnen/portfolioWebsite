const W = 1440;
const H = 320;
const GATE = 0.58 * W;
const MID = H / 2;
const K = (5.2 * Math.PI * 2) / W;
const T = 2;

const clean = (x: number) => Math.sin(x * K - T * 1.1) * H * 0.17;

function path(from: number, to: number, step: number, y: (x: number) => number) {
  let d = "";
  for (let x = from; x <= to; x += step) d += `${d ? "L" : "M"}${Math.round(x)} ${y(x).toFixed(1)}`;
  return d;
}

const noisy = (n: number) => (x: number) => {
  const amp = Math.pow(Math.max(0, 1 - x / GATE), 0.55);
  const noise =
    Math.sin(x * (0.021 + n * 0.0031) + n * 4.1 + T * (0.5 + n * 0.07)) +
    Math.sin(x * (0.063 + n * 0.0047) - T * (0.9 + n * 0.05) + n) * 0.6;
  return MID + clean(x) * (1 - amp) + noise * H * 0.2 * amp;
};

/** Rendered on the server, so the hero has its signal before any script runs. */
export function SignalStill() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="absolute inset-0 size-full"
    >
      {[0, 3, 6, 9, 12].map((n) => (
        <path
          key={n}
          d={path(0, GATE, 6, noisy(n))}
          stroke="#f2f5f3"
          strokeOpacity={0.3}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <path
        d={path(GATE, W + 8, 8, (x) => MID + clean(x))}
        className="stroke-signal"
        strokeWidth={2.25}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
