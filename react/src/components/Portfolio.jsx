import { useEffect, useRef, useState } from "react";
import { calm } from "../utils.js";
import Icon from "./Icon.jsx";
import Polaroids from "./Polaroids.jsx";
import Reveal from "./Reveal.jsx";
import WorkCard, { albumOf } from "./WorkCard.jsx";

const names = ["Proyek", "Kepanitiaan", "Sertifikat"];
// Halaman utama hanya menampilkan beberapa proyek teratas, sisanya di proyek.html
const featured = 4;

function Tabs({ tab, onTab }) {
  const buttons = useRef({});
  const switchByKey = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = names[(names.indexOf(tab) + step + names.length) % names.length];
    onTab(next);
    buttons.current[next].focus();
  };
  return (
    <Reveal className="tabs" role="tablist" aria-label="Jenis karya" onKeyDown={switchByKey}>
      {names.map((name) => (
        <button
          key={name}
          ref={(element) => { buttons.current[name] = element; }}
          type="button"
          role="tab"
          aria-selected={name === tab}
          tabIndex={name === tab ? 0 : -1}
          onClick={() => onTab(name)}
        >
          {name}
        </button>
      ))}
    </Reveal>
  );
}

function Carousel({ items, label, onOpenPhoto }) {
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  const checkEdge = () => {
    const { scrollLeft, scrollWidth, clientWidth } = track.current;
    const start = scrollLeft < 8;
    const end = scrollLeft > scrollWidth - clientWidth - 8;
    setEdge((old) => (old.start === start && old.end === end ? old : { start, end }));
  };
  useEffect(() => {
    checkEdge();
    window.addEventListener("resize", checkEdge);
    return () => window.removeEventListener("resize", checkEdge);
  }, [items.length]);

  const slide = (left) => track.current.scrollBy({ left, behavior: calm ? "auto" : "smooth" });
  const open = (work) => onOpenPhoto(albumOf(items, work, track.current));

  return (
    <div className="carousel" role="tabpanel" aria-label={label}>
      <button className="arrow prev" type="button" aria-label="Geser ke kiri" hidden={edge.start} onClick={() => slide(-370)}><Icon name="left" /></button>
      <div className="track" tabIndex={0} ref={track} onScroll={checkEdge}>
        {items.map((work, index) => (
          <WorkCard key={work.id ?? work.title} work={work} index={index} onOpen={open} />
        ))}
      </div>
      <button className="arrow next" type="button" aria-label="Geser ke kanan" hidden={edge.end} onClick={() => slide(370)}><Icon name="right" /></button>
    </div>
  );
}

export default function Portfolio({ works, tab, onTab, onOpenPhoto }) {
  const isProject = tab === "Proyek";
  const items = isProject ? works[tab].slice(0, featured) : works[tab];
  return (
    <section id="portfolio">
      <div className="wrap">
        <Reveal as="h2" className="big-title">Portofolio</Reveal>
        <Tabs tab={tab} onTab={onTab} />
        <Carousel key={tab} items={items} label={tab} onOpenPhoto={onOpenPhoto} />
        {isProject && <p className="see-all"><a className="btn" href="./proyek" data-page>Lihat semua proyek ({works.Proyek.length})</a></p>}
      </div>
      <Polaroids onOpenPhoto={onOpenPhoto} />
    </section>
  );
}
