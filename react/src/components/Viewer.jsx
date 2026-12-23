import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { image } from "../data.js";
import { calm } from "../utils.js";
import Icon from "./Icon.jsx";

const full = { transformOrigin: "0 0", transform: "none", clipPath: "inset(0px 0px 0px round 16px)" };

// Posisi awal supaya foto besar tepat menutupi foto kecil yang diklik
function fromThumb(photo, thumb) {
  const from = thumb.getBoundingClientRect();
  const to = photo.getBoundingClientRect();
  const scale = Math.max(from.width / to.width, from.height / to.height);
  const cropX = to.width - from.width / scale;
  const cropY = to.height - from.height / scale;
  const top = getComputedStyle(thumb).objectPosition.endsWith(" 0%") ? 0 : cropY / 2;
  return {
    transformOrigin: "0 0",
    transform: `translate(${from.left - to.left - (cropX / 2) * scale}px, ${from.top - to.top - top * scale}px) scale(${scale})`,
    clipPath: `inset(${top}px ${cropX / 2}px ${cropY - top}px round ${8 / scale}px)`,
  };
}

function onScreen(thumb) {
  const box = thumb.getBoundingClientRect();
  return box.bottom > 0 && box.top < window.innerHeight && box.right > 0 && box.left < window.innerWidth;
}

export default function Viewer({ items, index, thumbs, onClose }) {
  const dialog = useRef(null);
  const photo = useRef(null);
  const busy = useRef(true);
  const touchX = useRef(0);
  const [current, setCurrent] = useState(index);
  const [shown, setShown] = useState(false);
  const item = items[current];

  const play = (frames, options) =>
    calm ? Promise.resolve() : photo.current.animate(frames, options).finished.catch(() => {});
  const ready = () => photo.current.decode().catch(() => {});

  // Buka: foto membesar dari posisi foto kecil
  useEffect(() => {
    let cancelled = false;
    const thumb = thumbs[index];
    const element = photo.current;
    const stopScroll = (event) => event.preventDefault();
    const box = dialog.current;
    box.addEventListener("wheel", stopScroll, { passive: false });
    if (!box.open) box.showModal();
    element.style.opacity = 0;
    (async () => {
      await ready();
      if (cancelled) return;
      setShown(true);
      element.style.opacity = "";
      thumb.style.visibility = "hidden";
      await play([fromThumb(element, thumb), full], { duration: 520, easing: "cubic-bezier(0.2, 1.25, 0.35, 1)" });
      thumb.style.visibility = "";
      if (!cancelled) busy.current = false;
    })();
    return () => {
      cancelled = true;
      thumb.style.visibility = "";
      box.removeEventListener("wheel", stopScroll);
    };
    // Viewer dipasang ulang setiap kali foto dibuka, jadi cukup dijalankan sekali
  }, []);

  const close = async () => {
    if (busy.current) return;
    busy.current = true;
    const thumb = thumbs[current];
    setShown(false);
    if (onScreen(thumb)) {
      thumb.style.visibility = "hidden";
      await play([full, fromThumb(photo.current, thumb)], { duration: 340, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" });
      thumb.style.visibility = "";
    } else {
      await play([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(0.85)" }], { duration: 240, fill: "forwards" });
    }
    dialog.current?.close();
    onClose();
  };

  const step = async (direction) => {
    if (busy.current || items.length < 2) return;
    busy.current = true;
    const side = (x) => ({ opacity: 0, transform: `translateX(${x}px) scale(0.92)` });
    const center = { opacity: 1, transform: "none" };
    await play([center, side(direction * -90)], { duration: 160, easing: "ease-in" });
    photo.current.style.opacity = 0;
    flushSync(() => setCurrent((current + direction + items.length) % items.length));
    await ready();
    photo.current.style.opacity = "";
    await play([side(direction * 90), center], { duration: 320, easing: "cubic-bezier(0.2, 1.2, 0.35, 1)" });
    busy.current = false;
  };

  const swipe = (event) => {
    const moved = event.changedTouches[0].clientX - touchX.current;
    if (Math.abs(moved) > 45) step(moved < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={dialog}
      className={`viewer ${shown ? "shown" : ""}`}
      aria-label="Foto diperbesar"
      onClick={(event) => { if (event.target === dialog.current) close(); }}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
    >
      <img
        ref={photo}
        className="viewer-photo"
        src={image(item.img)}
        alt={item.title}
        onTouchStart={(event) => { touchX.current = event.changedTouches[0].clientX; }}
        onTouchEnd={swipe}
      />
      <div className="viewer-info" aria-live="polite">
        <strong>{item.title}</strong>
        {item.meta && <span className="viewer-meta">{item.meta}</span>}
        {items.length > 1 && <span className="viewer-count">{current + 1} / {items.length}</span>}
      </div>
      <button type="button" className="viewer-btn close" aria-label="Tutup" onClick={close}><Icon name="close" /></button>
      {items.length > 1 && (
        <>
          <button type="button" className="viewer-btn back" aria-label="Foto sebelumnya" onClick={() => step(-1)}><Icon name="left" /></button>
          <button type="button" className="viewer-btn forward" aria-label="Foto berikutnya" onClick={() => step(1)}><Icon name="right" /></button>
        </>
      )}
    </dialog>
  );
}
