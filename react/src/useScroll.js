import { useEffect, useEffectEvent } from "react";
import { onFrame } from "./utils.js";

// Jalankan callback saat halaman digulir atau ukurannya berubah
export default function useScroll(callback) {
  const run = useEffectEvent(callback);
  useEffect(() => {
    const queue = onFrame(() => run());
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    run();
    return () => {
      queue.cancel();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
}
