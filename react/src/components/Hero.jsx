import { useEffect, useRef } from "react";
import { image } from "../data.js";
import { calm, onFrame } from "../utils.js";

// Foto landscape untuk layar lebar, foto tegak untuk HP
function Photo({ name, alt }) {
  return (
    <picture>
      <source media="(min-aspect-ratio: 1/1)" width="2560" height="1707" srcSet={image(`hero/bromo${name}`)} />
      <img className="layer" width="1536" height="2048" src={image(`hero/bromo-hp${name}`)} alt={alt} fetchPriority="high" />
    </picture>
  );
}

export default function Hero() {
  const hero = useRef(null);
  const title = useRef(null);
  const intro = useRef(null);

  // Hero diam selama digulir: foto mendekat, nama mengecil dan tenggelam di balik gunung
  useEffect(() => {
    if (calm) return undefined;
    const stage = hero.current.firstElementChild;
    const layers = [...stage.querySelectorAll(".layer")];
    let mouseX = 0;
    const update = () => {
      const height = stage.offsetHeight;
      const length = hero.current.offsetHeight - height;
      if (window.scrollY > length + height) return;
      const p = Math.min(1, Math.max(0, window.scrollY / length));
      layers.forEach((layer) => {
        layer.style.transform = `translateX(${mouseX * -12}px) scale(${1.03 + p * 0.32})`;
      });
      title.current.style.transform = `translateY(${p * height * 0.46}px) scale(${1 - p * 0.55})`;
      stage.style.setProperty("--dark", Math.max(0, (p - 0.55) / 0.45) * 0.55);
      stage.style.setProperty("--hint", Math.max(0, 1 - p * 5));
      intro.current.inert = p > 0.2; // sudah pudar, jangan bisa diklik
    };
    const queue = onFrame(update);
    const move = (event) => {
      mouseX = event.clientX / window.innerWidth - 0.5;
      queue();
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("pointermove", move, { passive: true });
    update();
    return () => {
      queue.cancel();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <header id="home" className={calm ? "hero" : "hero hero-long"} ref={hero}>
      <div className="hero-stage">
      <Photo name="" alt="Irfan berdiri membelakangi kamera di lautan pasir Bromo" />
      <h1 className="hero-title" ref={title}>
        <span>Muhammad</span> Irfan Ramadhan
      </h1>
      {/* Gunung dan orang tanpa langit, supaya nama tenggelam di balik gunung saat digulir */}
      <Photo name="-depan" alt="" />
      <div className="hero-intro" ref={intro}>
        <p>Mahasiswa Teknik Informatika ITERA</p>
        <a className="btn" href="#portfolio">Lihat Proyek</a>
      </div>
      <a className="scroll-hint" href="#about">
        Gulir ke bawah<span aria-hidden="true">↓</span>
      </a>
      </div>
    </header>
  );
}
