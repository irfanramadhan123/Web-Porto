import { useEffect, useRef, useState } from "react";
import { image } from "./data.js";
import { editable } from "./sections.js";
import shrinkPhoto from "./shrinkPhoto.js";

const names = Object.keys(editable);

async function send(route, method = "GET", body) {
  let response;
  try {
    response = await fetch(`/api?r=${route}`, {
      method,
      ...(method !== "GET" && { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body ?? {}) }),
    });
  } catch {
    throw new Error("Tidak bisa terhubung. Periksa internetmu.");
  }
  const result = await response.json().catch(() => ({ error: "Halaman admin tidak tersedia di alamat ini." }));
  if (!response.ok) throw Object.assign(new Error(result.error), { status: response.status });
  return result;
}

function Login({ onDone }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get("password");
    setBusy(true);
    setError("");
    try {
      await send("masuk", "POST", { password });
      await onDone();
    } catch (problem) {
      setError(problem.message);
      setBusy(false);
    }
  };
  return (
    <form className="panel login" onSubmit={submit}>
      <h1>Admin</h1>
      <label>Password<input name="password" type="password" autoComplete="current-password" required autoFocus /></label>
      {error && <p className="problem" role="alert">{error}</p>}
      <button className="btn" disabled={busy}>{busy ? "Memeriksa..." : "Masuk"}</button>
    </form>
  );
}

function Editor({ section, item, onSave, onClose }) {
  const { fields, photo, photoRequired } = editable[section];
  const [picture, setPicture] = useState(item[photo] ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const dialog = useRef(null);
  useEffect(() => { dialog.current.showModal(); }, []);

  const pick = async (event) => {
    const [file] = event.target.files;
    event.target.value = "";
    if (!file) return;
    setBusy("Mengunggah foto...");
    setError("");
    try {
      const small = await shrinkPhoto(file).catch(() => { throw new Error("Foto ini tidak bisa dibaca. Coba JPG, PNG, atau WebP."); });
      setPicture((await send("foto", "POST", { photo: small })).photo);
    } catch (problem) {
      setError(problem.message);
    }
    setBusy("");
  };
  const submit = async (event) => {
    event.preventDefault();
    const data = { ...Object.fromEntries(new FormData(event.currentTarget)), [photo]: picture };
    setBusy("Menyimpan...");
    setError("");
    try {
      await onSave({ section, id: item.id, data });
    } catch (problem) {
      setError(problem.message);
      setBusy("");
    }
  };

  return (
    <dialog className="editor" ref={dialog} aria-labelledby="editor-title" onCancel={(event) => { event.preventDefault(); if (!busy) onClose(); }}>
      <form onSubmit={submit}>
        <h2 id="editor-title">{item.id ? `Ubah ${item.title}` : `Tambah ${section}`}</h2>
        {fields.map(({ name, label, max, required, long, link }) => {
          const Field = long ? "textarea" : "input";
          return (
            <label key={name}>
              <span>{label}{!required && <small> (boleh kosong)</small>}</span>
              <Field name={name} defaultValue={item[name] ?? ""} maxLength={max} required={required} {...(long ? { rows: 3 } : { type: link ? "url" : "text" })} {...(link && { placeholder: "https://", pattern: "https://.*", title: "Harus diawali https://" })} />
            </label>
          );
        })}
        <div className="picture">
          {picture ? <img src={image(picture)} alt="Foto sekarang" /> : <span className="empty">Belum ada foto</span>}
          <label className="btn ghost">{picture ? "Ganti foto" : "Pilih foto"}<input type="file" accept="image/*" onChange={pick} disabled={!!busy} /></label>
          {picture && !photoRequired && <button type="button" className="plain" onClick={() => setPicture("")}>Hapus foto</button>}
        </div>
        {error && <p className="problem" role="alert">{error}</p>}
        <div className="actions">
          <button className="btn" disabled={!!busy}>{busy || "Simpan"}</button>
          <button type="button" className="btn ghost" disabled={!!busy} onClick={onClose}>Batal</button>
        </div>
      </form>
    </dialog>
  );
}

export default function AdminPage() {
  const [content, setContent] = useState(null);
  const [status, setStatus] = useState("memuat"); // memuat, masuk, siap, gagal
  const [section, setSection] = useState(names[0]);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState(null); // { text, bad }
  const [busy, setBusy] = useState(false);

  const load = async () => {
    try {
      setContent(await send("data"));
      setStatus("siap");
    } catch (problem) {
      if (problem.status !== 401) setNotice({ text: problem.message, bad: true });
      setStatus(problem.status === 401 ? "masuk" : "gagal");
    }
  };
  useEffect(() => { load(); }, []);

  // Jalankan perubahan, lalu tampilkan isi terbaru
  const change = async (route, method, body, text) => {
    try {
      setContent(await send(route, method, body));
      setNotice({ text });
    } catch (problem) {
      if (problem.status === 401) setStatus("masuk");
      throw problem;
    }
  };
  const run = async (...args) => {
    setBusy(true);
    await change(...args).catch((problem) => setNotice({ text: problem.message, bad: true }));
    setBusy(false);
  };

  if (status === "memuat") return <main className="wrap admin"><p>Memuat...</p></main>;
  if (status === "gagal") return <main className="wrap admin"><p className="problem" role="alert">{notice?.text}</p><button className="btn" onClick={load}>Coba lagi</button></main>;
  if (status === "masuk") return <main className="wrap admin"><Login onDone={load} /></main>;

  const items = content[section];
  const move = (index, step) => {
    const ids = items.map((item) => item.id);
    [ids[index], ids[index + step]] = [ids[index + step], ids[index]];
    run("urutan", "POST", { section, ids }, "Urutan disimpan.");
  };
  const remove = (item) => {
    if (window.confirm(`Hapus "${item.title}"? Ini tidak bisa dibatalkan.`)) run("data", "DELETE", { id: item.id }, `${item.title} dihapus.`);
  };
  const leave = async () => {
    await send("keluar", "POST").catch(() => {});
    setStatus("masuk");
  };

  return (
    <main className="wrap admin">
      <header>
        <h1>Admin Portofolio</h1>
        <a className="btn ghost" href="./" target="_blank" rel="noopener">Lihat website</a>
        <button type="button" className="btn ghost" onClick={leave}>Keluar</button>
      </header>
      <div className="chips" role="group" aria-label="Bagian">
        {names.map((name) => (
          <button key={name} type="button" aria-pressed={name === section} onClick={() => { setSection(name); setNotice(null); }}>{name} <span>{content[name].length}</span></button>
        ))}
      </div>
      <div className="bar">
        <button type="button" className="btn" onClick={() => setEditing({})}>Tambah {section}</button>
        <p role="status" className={notice?.bad ? "problem" : "done"}>{notice?.text}</p>
      </div>
      {section === "Proyek" && <p className="hint">Empat proyek teratas tampil di halaman utama.</p>}
      <ol className="rows">
        {items.map((item, index) => {
          const picture = item[editable[section].photo];
          return (
            <li key={item.id} className="panel">
              {picture ? <img src={image(picture)} alt="" /> : <span className="empty">Tanpa foto</span>}
              <div><strong>{item.title}</strong><span>{item.meta ?? item.year}</span></div>
              <div className="actions">
                <button type="button" aria-label={`Naikkan ${item.title}`} disabled={busy || index === 0} onClick={() => move(index, -1)}>Naik</button>
                <button type="button" aria-label={`Turunkan ${item.title}`} disabled={busy || index === items.length - 1} onClick={() => move(index, 1)}>Turun</button>
                <button type="button" aria-label={`Ubah ${item.title}`} disabled={busy} onClick={() => setEditing(item)}>Ubah</button>
                <button type="button" className="danger" aria-label={`Hapus ${item.title}`} disabled={busy} onClick={() => remove(item)}>Hapus</button>
              </div>
            </li>
          );
        })}
      </ol>
      {!items.length && <p className="hint">Belum ada isi di bagian ini.</p>}
      {editing && (
        <Editor
          section={section}
          item={editing}
          onClose={() => setEditing(null)}
          onSave={async (body) => {
            await change("data", "POST", body, `${body.data.title} disimpan.`);
            setEditing(null);
          }}
        />
      )}
    </main>
  );
}
