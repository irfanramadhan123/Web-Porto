import { image } from "../data.js";

// Kartu karya, dipakai di halaman utama dan halaman semua proyek
export default function WorkCard({ work, index, heading: Heading = "h3", onOpen }) {
  return (
    <article className="work" style={{ animationDelay: `${index * 70}ms` }}>
      {work.img ? (
        <button className="shot" type="button" aria-label={`Perbesar gambar ${work.title}`} onClick={() => onOpen(work)}>
          <img loading="lazy" width="960" height="600" src={image(work.img)} alt="" />
        </button>
      ) : (
        <div className="soon">Coming soon</div>
      )}
      <div>
        <span className="year">{work.meta}</span>
        <Heading>{work.title}</Heading>
        <p>{work.text}</p>
        {work.role && <p className="role"><strong>Peran saya:</strong> {work.role}</p>}
        {(work.site || work.url) && (
          <p className="links">
            {work.site && <a className="btn" href={work.site} target="_blank" rel="noopener" aria-label={`Buka situs ${work.title}`}>Buka situs</a>}
            {work.url && <a className={work.site ? "btn ghost" : "btn"} href={work.url} target="_blank" rel="noopener" aria-label={`Lihat kode ${work.title} di GitHub`}>Lihat kode</a>}
          </p>
        )}
      </div>
    </article>
  );
}

// Data untuk penampil foto. Karya tanpa foto tidak ikut.
export function albumOf(items, work, container) {
  const photos = items.filter((item) => item.img);
  return { items: photos, index: photos.indexOf(work), thumbs: [...container.querySelectorAll(".shot img")] };
}
