// Bagian yang bisa diubah lewat halaman admin. Dipakai formulir admin dan pemeriksaan di server.
const text = (name, label, max, extra) => ({ name, label, max, required: true, ...extra });
const work = (metaLabel) => [
  text("title", "Judul", 100),
  text("meta", metaLabel, 120),
  text("text", "Penjelasan", 400, { long: true }),
  text("role", "Peran saya", 400, { long: true, required: false }),
  text("site", "Link situs", 300, { link: true, required: false }),
  text("url", "Link kode", 300, { link: true, required: false }),
];
const history = [
  text("title", "Nama", 100),
  text("year", "Tahun", 40),
  text("text", "Keterangan", 200, { long: true }),
];

export const editable = {
  Proyek: { fields: work("Teknologi, pisahkan dengan koma"), photo: "img" },
  Kepanitiaan: { fields: work("Tahun dan divisi"), photo: "img" },
  Sertifikat: { fields: work("Tahun"), photo: "img" },
  Pendidikan: { fields: history, photo: "logo", photoRequired: true },
  Pengalaman: { fields: history, photo: "logo", photoRequired: true },
};

export const photoUrl = (id) => `/api?r=foto&id=${id}`;
