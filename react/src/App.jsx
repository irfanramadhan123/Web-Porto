import { useEffect, useState } from "react";
import About from "./components/About.jsx";
import Contours from "./components/Contours.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Viewer from "./components/Viewer.jsx";
import { sections } from "./data.js";
import useScroll from "./useScroll.js";

export default function App({ content, startAt }) {
  const [active, setActive] = useState(() => Math.max(0, sections.findIndex(({ id }) => id === startAt)));
  const [tab, setTab] = useState("Proyek");
  const [album, setAlbum] = useState(null); // { items, index, thumbs }

  // Mulai langsung di bagian tertentu, misalnya saat kembali dari halaman proyek
  useEffect(() => {
    if (startAt) document.getElementById(startAt)?.scrollIntoView({ behavior: "instant" });
  }, []);

  useScroll(() => {
    let index = 0;
    sections.forEach(({ id }, i) => {
      if (document.getElementById(id).getBoundingClientRect().top < window.innerHeight * 0.45) index = i;
    });
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    setActive(atBottom ? sections.length - 1 : index);
  });

  // Tema berubah terang mulai bagian Portfolio
  const light = active >= 2;
  useEffect(() => {
    document.body.classList.toggle("light", light);
  }, [light]);

  const openTab = (name) => {
    setTab(name);
    document.getElementById("portfolio").scrollIntoView();
  };

  return (
    <>
      <Contours />
      <Navbar active={active} />
      <Hero />
      <main>
        <About content={content} onOpenTab={openTab} />
        <Portfolio works={content.works} tab={tab} onTab={setTab} onOpenPhoto={setAlbum} />
      </main>
      <Footer />
      {album && <Viewer {...album} onClose={() => setAlbum(null)} />}
    </>
  );
}
