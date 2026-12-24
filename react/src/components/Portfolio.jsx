import { useEffect, useRef, useState } from "react";
import { image, works } from "../data.js";
import { calm } from "../utils.js";
import Icon from "./Icon.jsx";
import Polaroids from "./Polaroids.jsx";
import Reveal from "./Reveal.jsx";

const names = Object.keys(works);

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
  }, []);

  const slide = (left) => track.current.scrollBy({ left, behavior: calm ? "auto" : "smooth" });
  // Karya tanpa foto menampilkan "Coming soon" dan tidak ikut di penampil foto
  const photos = items.filter((work) => work.img);
  const open = (work) => onOpenPhoto({ items: photos, index: photos.indexOf(work), thumbs: [...track.current.querySelectorAll(".shot img")] });

  return (
    <div className="carousel" role="tabpanel" aria-label={label}>
      <button className="arrow prev" type="button" aria-label="Geser ke kiri" hidden={edge.start} onClick={() => slide(-370)}><Icon name="left" /></button>
      <div className="track" tabIndex={0} ref={track} onScroll={checkEdge}>
        {items.map((work, index) => (
          <article className="work" key={work.title} style={{ animationDelay: `${index * 70}ms` }}>
            {work.img ? (
              <button className="shot" type="button" aria-label={`Perbesar gambar ${work.title}`} onClick={() => open(work)}>
                <img src={image(work.img)} alt="" />
              </button>
            ) : (
              <div className="soon">Coming soon</div>
            )}
            <div>
              <span className="year">{work.meta}</span>
              <h3>{work.title}</h3>
              <p>{work.text}</p>
              {work.role && <p className="role"><strong>Peran saya:</strong> {work.role}</p>}
              {(work.site || work.url) && (
                <p className="links">
                  {work.site && <a href={work.site} target="_blank" rel="noopener" aria-label={`Buka situs ${work.title}`}>Buka situs</a>}
                  {work.url && <a href={work.url} target="_blank" rel="noopener" aria-label={`Lihat kode ${work.title} di GitHub`}>Lihat kode</a>}
                </p>
              )}
            </div>
          </article>
        ))}
      </div>
      <button className="arrow next" type="button" aria-label="Geser ke kanan" hidden={edge.end} onClick={() => slide(370)}><Icon name="right" /></button>
    </div>
  );
}

export default function Portfolio({ tab, onTab, onOpenPhoto }) {
  return (
    <section id="portfolio">
      <div className="wrap">
        <Reveal as="h2" className="big-title">Portfolio</Reveal>
        <Tabs tab={tab} onTab={onTab} />
        <Carousel key={tab} items={works[tab]} label={tab} onOpenPhoto={onOpenPhoto} />
      </div>
      <Polaroids onOpenPhoto={onOpenPhoto} />
    </section>
  );
}
