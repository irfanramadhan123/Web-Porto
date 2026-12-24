import { useEffect, useRef } from "react";
import { image } from "../data.js";
import { calm } from "../utils.js";

const photo = image("profil/foto-irfan");
const code = "const irfan = { kampus: 'ITERA', jurusan: 'Informatika', suka: ['web', 'ui', 'komik'] }; while (belajar) { coba(); perbaiki(); } ".repeat(40);

export default function Portrait() {
  const portrait = useRef(null);
  const lens = useRef(null);
  const hovering = useRef(false);

  const moveLens = (x, y, radius) => {
    lens.current.style.setProperty("--x", `${x}%`);
    lens.current.style.setProperty("--y", `${y}%`);
    lens.current.style.setProperty("--r", `${radius}%`);
  };

  // Lensa bergerak sendiri selama fotonya terlihat dan tidak disentuh
  useEffect(() => {
    if (calm) return undefined;
    let frame = 0;
    const drift = (time) => {
      if (!hovering.current) moveLens(50 + Math.sin(time / 1300) * 20, 36 + Math.cos(time / 1700) * 18, 17);
      frame = requestAnimationFrame(drift);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(drift);
    });
    observer.observe(portrait.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const follow = (event) => {
    hovering.current = true;
    const box = portrait.current.getBoundingClientRect();
    moveLens(((event.clientX - box.left) / box.width) * 100, ((event.clientY - box.top) / box.height) * 100, 24);
  };

  return (
    <div className="portrait" ref={portrait} onPointerMove={follow} onPointerLeave={() => { hovering.current = false; }}>
      <img width="460" height="460" src={photo} alt="Foto Muhammad Irfan Ramadhan" />
      <div className="lens" ref={lens} aria-hidden="true">
        <div className="lens-photo" style={{ "--photo": `url("${new URL(photo, document.baseURI).href}")` }}>
          <pre>{code}</pre>
        </div>
      </div>
    </div>
  );
}
