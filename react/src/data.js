// Isi awal portofolio, juga cadangan kalau database tidak bisa dihubungi.
// Setelah database aktif, proyek dan pengalaman diubah lewat /admin.
// Semua isi portofolio ada di sini. Ubah atau tambah data tanpa menyentuh komponen.
// Gambar disimpan di public/images, ditulis tanpa ".webp".
const base = import.meta.env?.BASE_URL ?? "./";
// Foto dari halaman admin sudah berupa alamat lengkap (/api?r=foto...)
export const image = (name) => name.startsWith("/") ? name : `${base}images/${name}.webp`;
export const resumeUrl = `${base}resume.pdf`;

export const sections = [
  { id: "home", label: "Beranda" },
  { id: "about", label: "Tentang" },
  { id: "portfolio", label: "Portofolio" },
  { id: "contact", label: "Kontak" },
];

export const education = [
  { logo: "logo/itera", year: "2024 - Sekarang", title: "Institut Teknologi Sumatera", text: "S1 Teknik Informatika, IPK 3.80 / 4.00" },
  { logo: "logo/man1metro", year: "2021 - 2024", title: "MAN 1 Metro", text: "Jurusan MIPA" },
  { logo: "logo/muad", year: "2018 - 2021", title: "SMP Muhammadiyah Ahmad Dahlan Metro", text: "Sekolah Menengah Pertama" },
];

export const experience = [
  { logo: "logo/hmif", year: "2026 - Sekarang", title: "HMIF ITERA", text: "Staff Departemen Eksternal, Divisi Ekstra Kampus" },
  { logo: "logo/itera", year: "2026", title: "Asisten Praktikum", text: "Pengenalan Komputasi, TPB ITERA" },
  { logo: "logo/ppi", year: "2022 - Sekarang", title: "Purna Paskibraka Indonesia", text: "Anggota, Cabang Kota Metro" },
];

export const works = {
  // role: bagian yang dikerjakan sendiri, url: kode di GitHub, site: situs yang sudah online
  Proyek: [
    { img: "proyek/anak-ambis", title: "Anak Ambis", meta: "Next.js", text: "Rumah induk sembilan proyek yang dibangun bersama tim beranggotakan tujuh orang.", role: "Membuat situsnya, dari filter proyek dan kartu anggota sampai animasi monster.", url: "https://github.com/ANAK-AMBIS/ANAK-AMBIS", site: "https://anakambis.my.id" },
    { img: "proyek/baybux", title: "BayBux", meta: "React, TypeScript, Laravel", text: "Toko top up Robux dengan pembayaran QRIS dan panel admin, dibangun berdua dengan teman.", role: "Merancang tampilan toko: beranda, tema, maskot Bay beserta animasinya, navigasi HP, dan merapikan panel admin.", site: "https://baybux.com" },
    { img: "proyek/balamwifi", title: "BalamWiFi", meta: "Next.js, Express, Kotlin", text: "Direktori tempat dengan WiFi publik di Bandar Lampung, lengkap dengan laporan kecepatan dan ulasan.", role: "Merapikan tampilan web: navbar HP, kartu dan detail tempat, serta halaman tes kecepatan.", url: "https://github.com/ANAK-AMBIS/LampungWifi", site: "https://balamwifi.my.id" },
    { img: "proyek/umkm-way-huwi", title: "Panel UMKM Way Huwi", meta: "Next.js, PostgreSQL", text: "Direktori UMKM Dusun 6 Desa Way Huwi, sekaligus panel data usaha dan iuran bulanan.", role: "Membuat halaman publik direktori, menata ulang panel admin, dan menyeragamkan desain.", url: "https://github.com/ANAK-AMBIS/Kapita-Selekta", site: "https://kapita-selekta-mu.vercel.app" },
    { img: "proyek/ambisrouter", title: "AmbisRouter", meta: "Rust, Svelte", text: "Satu alamat API untuk banyak provider AI, dijalankan sendiri lengkap dengan dashboard.", role: "Merancang halaman Usage dengan visual tata surya dan halaman Keamanan di dashboard.", url: "https://github.com/ANAK-AMBIS/AmbisRouter" },
    { img: "proyek/we-are-haji", title: "We Are HAJI", meta: "Next.js, TypeScript", text: "Halaman perkenalan tim HAJI: Hanung, Arfa, Jeremi, dan Irfan.", role: "Membuat dan mengisi halaman profil saya di situs tim.", url: "https://github.com/ANAK-AMBIS/WE-ARE-HAJI", site: "https://we-are-haji.vercel.app" },
    { img: "proyek/uangku", title: "Uangku", meta: "React, Express, PostgreSQL", text: "Pencatatan keuangan pribadi dengan grafik interaktif, anggaran, dan target tabungan.", url: "https://github.com/irfanramadhan123/Pencatatan_Keuangan" },
    { img: "proyek/pippiyy", title: "Pippiyy", meta: "Next.js, React", text: "Kado ulang tahun digital dengan amplop interaktif, dinding polaroid, dan musik latar.", url: "https://github.com/irfanramadhan123/pippiyy" },
  ],
  Kepanitiaan: [
    { img: "kegiatan/web3", title: "Web3 Goes to ITERA", meta: "2026, Divisi Operasional", text: "Mengelola kebutuhan operasional agar rangkaian acara berjalan dengan baik." },
    { img: "kegiatan/pplk", title: "PPLK ITERA", meta: "2026, Sub Divisi Content Research", text: "Riset, pengumpulan, dan validasi data untuk konten website PPLK 2026." },
    { img: "kegiatan/infest-2026", title: "Informatics Festival 2026", meta: "2026, Sub Divisi Manajemen Lomba", text: "Berperan dalam pengelolaan perlombaan sebagai Staff Divisi Acara." },
    { img: "kegiatan/infest-2025", title: "Informatics Festival 2025", meta: "2025, Sub Divisi Dana Usaha", text: "Membantu memenuhi kebutuhan pendanaan acara melalui kegiatan dana usaha." },
    { img: "kegiatan/igttpb", title: "Informatics Goes to TPB", meta: "2025, Divisi Acara", text: "Terlibat dalam penyelenggaraan acara sebagai bagian dari Divisi Acara." },
    // Belum ada foto. Setelah ada, tambahkan img: "kegiatan/nama-file"
    { title: "Hijau Bergelora", meta: "2025, Divisi Acara", text: "Terlibat dalam penyelenggaraan acara sebagai bagian dari Divisi Acara." },
  ],
  Sertifikat: [
    { img: "sertifikat/asprak-pk", title: "Asisten Praktikum Pengenalan Komputasi", meta: "2026", text: "Pusat Tahap Persiapan Bersama ITERA, Semester Genap 2025/2026." },
  ],
};

export const skills = ["C++", "Python", "HTML", "CSS", "JavaScript", "React JS", "Next.js", "PostgreSQL", "Figma", "Canva"];

// x dan y: posisi dalam persen, angle: kemiringan, speed: kecepatan parallax
export const polaroids = [
  { img: "kegiatan/hmif-1", title: "Departemen Eksternal HMIF ITERA", x: 2, y: 4, angle: -7, speed: 0.1 },
  { img: "kegiatan/web3", title: "Web3 Goes to ITERA", x: 66, y: 0, angle: 6, speed: -0.08 },
  { img: "kegiatan/pplk", title: "Panitia PPLK ITERA", x: 34, y: 14, angle: 2, speed: 0.04 },
  { img: "kegiatan/hmif-2", title: "Divisi Ekstra Kampus HMIF ITERA", x: 5, y: 62, angle: 5, speed: -0.07 },
  { img: "kegiatan/infest-2025", title: "Panitia Informatics Festival 2025", x: 64, y: 60, angle: -5, speed: 0.09 },
];

export const socials = [
  {
    name: "GitHub",
    url: "https://github.com/irfanramadhan123",
    icon: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/irfanrmdan",
    icon: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    name: "Email",
    url: "mailto:muhammad.124140159@student.itera.ac.id",
    icon: "M22.288 21h-20.576c-.945 0-1.712-.767-1.712-1.712v-13.576c0-.945.767-1.712 1.712-1.712h20.576c.945 0 1.712.767 1.712 1.712v13.576c0 .945-.767 1.712-1.712 1.712zm-10.288-6.086l-9.342-6.483-.02 11.569h18.684v-11.569l-9.322 6.483zm8.869-9.914h-17.789l8.92 6.229s6.252-4.406 8.869-6.229z",
  },
];
