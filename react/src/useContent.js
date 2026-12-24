import { useEffect, useState } from "react";
import { education, experience, works } from "./data.js";

// Isi terbaru diambil dari database. Kalau gagal atau terlalu lama, dipakai isi dari data.js.
const original = { education, experience, works };
const hasDatabase = !window.location.hostname.endsWith("github.io");

async function load() {
  const response = await fetch("/api?r=isi", { signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error(`Isi tidak bisa diambil: ${response.status}`);
  const { Pendidikan, Pengalaman, ...rest } = await response.json();
  return { education: Pendidikan, experience: Pengalaman, works: rest };
}

export default function useContent() {
  const [state, setState] = useState({ content: original, settled: !hasDatabase });
  useEffect(() => {
    if (!hasDatabase) return;
    load()
      .catch(() => original)
      .then((content) => setState({ content, settled: true }));
  }, []);
  return state;
}
