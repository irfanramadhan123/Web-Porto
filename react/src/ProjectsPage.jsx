import { useRef, useState } from "react";
import Contours from "./components/Contours.jsx";
import Footer from "./components/Footer.jsx";
import Icon from "./components/Icon.jsx";
import Viewer from "./components/Viewer.jsx";
import WorkCard, { albumOf } from "./components/WorkCard.jsx";
import useContent from "./useContent.js";

const all = "Semua";
const techs = (work) => work.meta.split(",").map((tech) => tech.trim()).filter(Boolean);

export default function ProjectsPage() {
  const { content, settled } = useContent();
  const projects = content.works.Proyek;
  // Filter dibuat otomatis dari teknologi yang dipakai minimal dua proyek
  const count = (tech) => projects.filter((work) => techs(work).includes(tech)).length;
  const filters = [...new Set(projects.flatMap(techs))].filter((tech) => count(tech) > 1).sort((a, b) => count(b) - count(a));
  const [filter, setFilter] = useState(all);
  const [album, setAlbum] = useState(null);
  const grid = useRef(null);
  const shown = filter === all ? projects : projects.filter((work) => techs(work).includes(filter));

  return (
    <>
      <Contours />
      <main className="wrap projects">
        <a className="back-home" href="./#portfolio"><Icon name="left" />Kembali ke beranda</a>
        <h1>Semua Proyek</h1>
        {settled && <>
        <p className="lead">{projects.length} proyek yang saya kerjakan sendiri maupun bersama tim.</p>
        <div className="chips" role="group" aria-label="Saring menurut teknologi">
          {[all, ...filters].map((name) => (
            <button key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>
              {name} <span>{name === all ? projects.length : count(name)}</span>
            </button>
          ))}
        </div>
        <div className="grid" ref={grid} key={filter}>
          {shown.map((work, index) => (
            <WorkCard key={work.id ?? work.title} work={work} index={index} heading="h2" onOpen={() => setAlbum(albumOf(shown, work, grid.current))} />
          ))}
        </div>
        </>}
      </main>
      <Footer />
      {album && <Viewer {...album} onClose={() => setAlbum(null)} />}
    </>
  );
}
