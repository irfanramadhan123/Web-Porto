import { useRef } from "react";
import { image, polaroids } from "../data.js";
import useScroll from "../useScroll.js";
import { calm } from "../utils.js";

export default function Polaroids({ onOpenPhoto }) {
  const board = useRef(null);

  useScroll(() => {
    const box = board.current.getBoundingClientRect();
    if (calm || box.top > window.innerHeight || box.bottom < 0) return;
    const offset = box.top + box.height / 2 - window.innerHeight / 2;
    board.current.querySelectorAll(".polaroid").forEach((element, index) => {
      element.style.transform = `translateY(${offset * polaroids[index].speed}px)`;
    });
  });

  const open = (index) => onOpenPhoto({ items: polaroids, index, thumbs: [...board.current.querySelectorAll("img")] });

  return (
    <div className="polaroids wrap" ref={board}>
      <p>Momen bersama tim dan kepanitiaan</p>
      {polaroids.map((photo, index) => (
        <button
          key={photo.img}
          type="button"
          className="polaroid"
          style={{ left: `${photo.x}%`, top: `${photo.y}%`, "--a": `${photo.angle}deg` }}
          onClick={() => open(index)}
        >
          <span><img loading="lazy" width="1000" height="750" src={image(photo.img)} alt={photo.title} /></span>
        </button>
      ))}
    </div>
  );
}
