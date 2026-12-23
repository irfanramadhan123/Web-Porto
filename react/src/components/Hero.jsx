import { useEffect, useRef } from "react";
import { calm, onFrame } from "../utils.js";

function Layer({ depth, children }) {
  return (
    <svg className="layer" data-depth={depth} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice">
      {children}
    </svg>
  );
}

export default function Hero() {
  const hero = useRef(null);
  const title = useRef(null);

  // Parallax: tiap lapisan bergerak dengan kecepatan berbeda
  useEffect(() => {
    if (calm) return undefined;
    const layers = [...hero.current.querySelectorAll(".layer")];
    let mouseX = 0;
    const update = () => {
      const y = window.scrollY;
      if (y > window.innerHeight) return;
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.depth);
        layer.style.transform = `translate(${mouseX * depth * -34}px, ${y * (0.62 - depth)}px) scale(1.05)`;
      });
      title.current.style.transform = `translateY(${y * 0.5}px)`;
    };
    const queue = onFrame(update);
    const move = (event) => {
      mouseX = event.clientX / window.innerWidth - 0.5;
      queue();
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    update();
    return () => {
      queue.cancel();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <header id="home" className="hero" ref={hero}>
      <div className="scene" aria-hidden="true">
        <Layer depth={0.1}>
          <defs>
            <radialGradient id="glow"><stop offset="0" stopColor="#ffe3b0" /><stop offset=".35" stopColor="#ffb27a" stopOpacity=".55" /><stop offset="1" stopColor="#ff8f6b" stopOpacity="0" /></radialGradient>
          </defs>
          <circle cx="800" cy="455" r="420" fill="url(#glow)" />
          <circle cx="800" cy="440" r="92" fill="#ffe9c4" />
        </Layer>
      </div>
      <h1 className="hero-title" ref={title}>
        <span>Muhammad</span>Irfan Ramadhan
      </h1>
      <div className="scene" aria-hidden="true">
        <Layer depth={0.22}>
          <defs>
            <linearGradient id="vol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b3f6e" /><stop offset="1" stopColor="#7a5a80" /></linearGradient>
            <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e79a7c" /><stop offset=".3" stopColor="#7a5f8c" /><stop offset="1" stopColor="#182a49" /></linearGradient>
          </defs>
          <g fill="#fff" opacity=".16"><ellipse cx="770" cy="330" rx="46" ry="20" /><ellipse cx="822" cy="298" rx="66" ry="26" /><ellipse cx="900" cy="262" rx="92" ry="30" /></g>
          <path fill="#8d6a8c" opacity=".7" d="M0 620 160 560 330 590 520 540 700 620ZM950 620 1130 545 1290 585 1450 550 1600 600V620Z" />
          <path fill="url(#vol)" d="M330 625C500 575 620 460 716 358L742 350 762 364 790 352 816 368C930 480 1050 580 1270 625Z" />
          <path fill="#2e2850" opacity=".45" d="M790 352 816 368C930 480 1050 580 1270 625H900C880 540 820 450 790 352Z" />
          <path fill="none" stroke="#ffb48a" strokeOpacity=".5" strokeWidth="3" d="M716 358C660 420 600 490 520 550M742 350C710 440 660 520 620 590M762 364C760 440 740 520 730 600" />
          <rect y="618" width="1600" height="300" fill="url(#sea)" />
          <g stroke="#ffe3b8" strokeLinecap="round" strokeWidth="4" opacity=".75"><path d="M720 636H880M746 654H862M700 674H790M812 676H900M760 698H846M730 722H800" /></g>
        </Layer>
        <Layer depth={0.4}>
          <path fill="#1c2b4e" d="M0 640C120 600 240 650 380 700 500 742 600 800 740 850V920H0ZM1600 620C1450 610 1360 670 1230 715 1120 752 1010 800 860 850V920H1600Z" />
        </Layer>
        <Layer depth={0.6}>
          <defs>
            <path id="frond" d="M0 0C60-70 170-80 270 10 210-20 190-18 178 2 160-26 140-28 128-8 112-36 92-36 78-14 60-34 30-26 0 0Z" />
            <g id="palm"><path d="M-14 640C10 420-20 240 0 0H22C16 240 50 430 34 640Z" /><use href="#frond" /><use href="#frond" transform="rotate(-42)" /><use href="#frond" transform="rotate(38)" /><use href="#frond" transform="scale(-1 1)" /><use href="#frond" transform="scale(-1 1) rotate(-42)" /><use href="#frond" transform="scale(-1 1) rotate(38)" /></g>
          </defs>
          <g fill="#0c1730">
            <path d="M0 780C300 760 520 800 800 812 1080 800 1300 760 1600 780V930H0Z" />
            <use href="#palm" transform="translate(150 230)" /><use href="#palm" transform="translate(340 420) scale(.7)" />
            <use href="#palm" transform="translate(1450 200)" /><use href="#palm" transform="translate(1270 410) scale(.7)" />
          </g>
          <g transform="translate(160 161) scale(.8)">
          <g fill="#0c1730">
            <circle cx="800" cy="596" r="23" />
            <path d="M775 600C768 566 788 556 803 560 826 556 834 580 825 602Z" />
            <path d="M790 616H810L836 632C846 660 848 690 844 722L832 724 828 672 826 728 822 818H804L800 740 796 818H778L774 728 772 672 768 724 756 722C752 690 754 660 764 632Z" />
          </g>
          <path fill="none" stroke="#ffb48a" strokeOpacity=".55" strokeWidth="2.5" d="M764 632 790 616M810 616 836 632M780 574C790 560 814 558 825 576" />
          </g>
        </Layer>
      </div>
      <a className="scroll-hint" href="#about">
        Gulir ke bawah<span aria-hidden="true">↓</span>
      </a>
    </header>
  );
}
