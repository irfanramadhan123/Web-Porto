import { socials } from "../data.js";
import Reveal from "./Reveal.jsx";

export default function Footer() {
  return (
    <footer id="contact">
      <Reveal className="wrap">
        <div>
          <p className="foot-name">Irfan Ramadhan</p>
          <p>Mahasiswa Teknik Informatika ITERA</p>
        </div>
        <div className="socials">
          {socials.map(({ name, url, icon }) => (
            <a key={name} href={url} {...(url.startsWith("http") && { target: "_blank", rel: "noopener" })}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d={icon} /></svg>
              {name}
            </a>
          ))}
        </div>
      </Reveal>
      <p className="copyright">© 2026 Muhammad Irfan Ramadhan</p>
    </footer>
  );
}
