import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { sections } from "../data.js";

export default function Navbar({ active }) {
  const links = useRef([]);
  const bot = useRef(null);
  const [pill, setPill] = useState({ left: 0, width: 80 });

  useLayoutEffect(() => {
    const place = () => {
      const link = links.current[active];
      setPill({ left: link.offsetLeft, width: link.offsetWidth });
    };
    place();
    // Ukur ulang saat font selesai dimuat atau ukuran layar berubah
    const observer = new ResizeObserver(place);
    links.current.forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [active]);

  // Mata robot mengikuti kursor
  useEffect(() => {
    const look = (event) => {
      const box = bot.current.getBoundingClientRect();
      const angle = Math.atan2(event.clientY - box.top, event.clientX - box.left);
      bot.current.style.setProperty("--ex", `${Math.cos(angle) * 3}px`);
      bot.current.style.setProperty("--ey", `${Math.sin(angle) * 3}px`);
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => window.removeEventListener("pointermove", look);
  }, []);

  return (
    <nav className="nav" aria-label="Navigasi utama">
      <span className="nav-pill" aria-hidden="true" style={{ width: pill.width, transform: `translateX(${pill.left}px)` }}>
        <span className="bot" ref={bot}><i /><i /></span>
      </span>
      {sections.map(({ id, label }, index) => (
        <a
          key={id}
          href={`#${id}`}
          ref={(element) => { links.current[index] = element; }}
          className={index === active ? "active" : undefined}
          aria-current={index === active ? "true" : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
