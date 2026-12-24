import { useRef, useState } from "react";
import { image } from "../data.js";
import useScroll from "../useScroll.js";
import { calm } from "../utils.js";
import Reveal from "./Reveal.jsx";

const DOT = 26; // jarak dari atas item ke tengah bulatan

export default function Timeline({ title, items }) {
  const list = useRef(null);
  const [reached, setReached] = useState(0);

  // Garis terisi mengikuti posisi gulir
  useScroll(() => {
    const element = list.current;
    const box = element.getBoundingClientRect();
    const end = element.lastElementChild.offsetHeight - DOT;
    const length = box.height - DOT - end;
    const progress = calm ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.7 - box.top - DOT) / length));
    element.style.setProperty("--end", `${end}px`);
    element.style.setProperty("--p", progress);
    setReached(progress > 0 ? [...element.children].filter((item) => item.offsetTop <= progress * length + 1).length : 0);
  });

  return (
    <div>
      <h3>{title}</h3>
      <ol className="timeline" ref={list}>
        {items.map((item, index) => (
          <Reveal as="li" key={item.id ?? item.title} className={index < reached ? "on" : ""}>
            <img loading="lazy" width="52" height="52" src={image(item.logo)} alt="" />
            <div>
              <span className="year">{item.year}</span>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
