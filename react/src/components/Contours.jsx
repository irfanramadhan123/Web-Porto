const centers = [[260, 240], [1240, 180], [780, 620], [1480, 820], [120, 900]];

const lines = centers.flatMap(([cx, cy], seed) =>
  Array.from({ length: 7 }, (_, i) => {
    const ring = i + 1;
    const points = Array.from({ length: 48 }, (_, step) => {
      const angle = (step / 48) * Math.PI * 2;
      const wave = Math.sin(angle * 3 + seed * 2) * 0.16 + Math.sin(angle * 5 + seed + ring * 0.25) * 0.08;
      const radius = ring * 48 * (1 + wave);
      return `${(cx + Math.cos(angle) * radius * 1.25).toFixed(1)} ${(cy + Math.sin(angle) * radius).toFixed(1)}`;
    });
    return `M${points.join("L")}Z`;
  }),
);

export default function Contours() {
  return (
    <svg className="contours" aria-hidden="true" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
      {lines.map((d) => <path key={d} d={d} />)}
    </svg>
  );
}
