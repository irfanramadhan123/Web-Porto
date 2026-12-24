import { useEffect, useState } from "react";
import About from "./components/About.jsx";
import Contours from "./components/Contours.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/Hero.jsx";
import Navbar from "./components/Navbar.jsx";
import Portfolio from "./components/Portfolio.jsx";
import Viewer from "./components/Viewer.jsx";
import { sections } from "./data.js";
import useContent from "./useContent.js";
import useScroll from "./useScroll.js";

export default function App() {
  const [active, setActive] = useState(0);
  const { content } = useContent();
  const [tab, setTab] = useState("Proyek");
  const [album, setAlbum] = useState(null); // { items, index, thumbs }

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

  // Tautan seperti ./#portfolio dari halaman lain
  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: "instant" });
  }, []);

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
