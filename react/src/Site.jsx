import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import App from "./App.jsx";
import ProjectsPage from "./ProjectsPage.jsx";
import useContent from "./useContent.js";
import { calm } from "./utils.js";

const isProjects = (path) => /\/proyek(\.html)?\/?$/.test(path);
const owner = "Muhammad Irfan Ramadhan";

// Beranda dan halaman Semua Proyek berpindah tanpa memuat ulang, supaya bisa dianimasikan di semua browser
export default function Site() {
  const { content, settled } = useContent();
  const [projects, setProjects] = useState(() => isProjects(window.location.pathname));
  const current = useRef(projects);
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const show = () => {
      const next = isProjects(window.location.pathname);
      if (next === current.current) return;
      current.current = next;
      const update = () => {
        flushSync(() => {
          setMoved(true);
          setProjects(next);
        });
        if (next) window.scrollTo({ top: 0, behavior: "instant" });
      };
      if (calm || !document.startViewTransition) update();
      else document.startViewTransition(update);
    };
    const click = (event) => {
      const link = event.target.closest("a[data-page]");
      if (!link || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      window.history.pushState(null, "", link.href);
      show();
    };
    document.addEventListener("click", click);
    window.addEventListener("popstate", show);
    return () => {
      document.removeEventListener("click", click);
      window.removeEventListener("popstate", show);
    };
  }, []);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("page-projects", projects);
    document.title = projects ? `Semua Proyek | ${owner}` : `${owner} | Portofolio`;
    if (projects) document.body.classList.add("light");
  }, [projects]);

  return projects
    ? <ProjectsPage content={content} settled={settled} />
    : <App content={content} startAt={moved ? "portfolio" : window.location.hash.slice(1)} />;
}
