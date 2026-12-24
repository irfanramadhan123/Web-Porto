import { image, resumeUrl, skills } from "../data.js";
import Portrait from "./Portrait.jsx";
import Reveal from "./Reveal.jsx";
import Timeline from "./Timeline.jsx";

function Folder({ name, items, onOpen }) {
  return (
    <Reveal as="button" type="button" className="folder" aria-label={`Buka ${name}, ${items.length} item`} onClick={onOpen}>
      <span className="back" />
      {items.filter((item) => item.img).slice(0, 3).map((item) => <img key={item.id ?? item.title} loading="lazy" width="960" height="600" src={image(item.img)} alt="" />)}
      <span className="front"><strong>{items.length}</strong>{name}</span>
    </Reveal>
  );
}

function Skills() {
  // Diulang empat kali supaya gerakannya tidak terputus
  const loop = [0, 1, 2, 3].flatMap((round) => skills.map((skill) => ({ skill, key: `${round}-${skill}` })));
  return (
    <div className="marquee" role="img" aria-label={`Keahlian: ${skills.join(", ")}`}>
      <div aria-hidden="true">{loop.map(({ skill, key }) => <span key={key}>{skill}</span>)}</div>
    </div>
  );
}

export default function About({ content, onOpenTab }) {
  const { education, experience, works } = content;
  return (
    <section id="about" className="wrap">
      <Reveal as="h2" className="big-title">Tentang Saya</Reveal>
      <div className="intro">
        <Reveal className="intro-name">
          <p className="hi">Hai, saya</p>
          <p className="name">Muhammad Irfan Ramadhan</p>
          <a className="btn" href={resumeUrl} target="_blank" rel="noopener">Lihat Resume</a>
        </Reveal>
        <Reveal><Portrait /></Reveal>
        <Reveal className="intro-text">
          <p>Mahasiswa Teknik Informatika angkatan 2024 di Institut Teknologi Sumatera.</p>
          <p>Saya antusias mempelajari pengembangan sistem, teknologi informasi, dan tren inovasi terkini.</p>
          <a className="btn ghost" href="#portfolio">Lihat Proyek</a>
        </Reveal>
      </div>

      <div className="timelines">
        {education.length > 0 && <Timeline title="Pendidikan" items={education} />}
        {experience.length > 0 && <Timeline title="Pengalaman" items={experience} />}
      </div>

      <div className="folders">
        {Object.entries(works).map(([name, items]) => (
          <Folder key={name} name={name} items={items} onOpen={() => onOpenTab(name)} />
        ))}
      </div>

      <Skills />
    </section>
  );
}
