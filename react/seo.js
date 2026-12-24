// Membuat robots.txt, sitemap.xml, llms.txt, dan data SEO saat build.
// Isinya diambil dari src/data.js, jadi selalu sama dengan website.
import { education, experience, skills, socials, works } from "./src/data.js";

const site = "https://www.eithez.my.id/";
const name = "Muhammad Irfan Ramadhan";
const title = `${name} | Portofolio`;
const about = `Portofolio ${name}, mahasiswa Teknik Informatika Institut Teknologi Sumatera (ITERA) angkatan 2024. Berisi proyek, pengalaman organisasi, kepanitiaan, dan sertifikat.`;

const detail = (item) => (item.role ? `${item.text} Peran: ${item.role}` : item.text);
const line = (item) => `${item.title} (${item.year ?? item.meta}): ${detail(item)}`;
const groups = [
  ["Pendidikan", education],
  ["Pengalaman", experience],
  ...Object.entries(works),
];
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

const robots = `User-agent: *
Allow: /

Sitemap: ${site}sitemap.xml
`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site}</loc></url>
  <url><loc>${site}proyek.html</loc></url>
</urlset>
`;

const llms = `# ${name}

> ${about}

${groups.map(([label, items]) => `## ${label}

${items.map((item) => (item.site || item.url ? `- [${item.title}](${item.site ?? item.url}): ${detail(item)} Teknologi: ${item.meta}.${item.url ? ` Kode: ${item.url}` : ""}` : `- ${line(item)}`)).join("\n")}`).join("\n\n")}

## Keahlian

${skills.join(", ")}

## Tautan

- [Website](${site}): Halaman utama portofolio
- [Semua Proyek](${site}proyek.html): Daftar lengkap proyek
- [CV](${site}resume.pdf): Resume dalam format PDF
${socials.map((item) => `- [${item.name}](${item.url})`).join("\n")}
`;

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site,
  inLanguage: "id",
  mainEntity: {
    "@type": "Person",
    name,
    alternateName: "Irfan Ramadhan",
    url: site,
    image: `${site}images/share.jpg`,
    description: about,
    affiliation: { "@type": "CollegeOrUniversity", name: "Institut Teknologi Sumatera" },
    knowsAbout: skills,
    sameAs: socials.map((item) => item.url).filter((url) => url.startsWith("https")),
  },
};

const head = `<title>${title}</title>
    <meta name="description" content="${escape(about)}" />
    <meta name="author" content="${name}" />
    <link rel="canonical" href="${site}" />
    <meta property="og:type" content="profile" />
    <meta property="og:locale" content="id_ID" />
    <meta property="og:url" content="${site}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${escape(about)}" />
    <meta property="og:image" content="${site}images/share.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(person).replace(/</g, "\\u003c")}</script>`;

const list = (items) => `<ul>${items.map((item) => `<li>${escape(line(item))}${item.site ? ` <a href="${item.site}">Situs</a>` : ""}${item.url ? ` <a href="${item.url}">GitHub</a>` : ""}</li>`).join("")}</ul>`;

// Isi untuk pembaca yang tidak menjalankan JavaScript, termasuk banyak crawler AI
const plain = `<noscript>
      <h1>${name}</h1>
      <p>${escape(about)}</p>
      ${groups.map(([label, items]) => `<h2>${label}</h2>
      ${list(items)}`).join("\n      ")}
      <h2>Keahlian</h2>
      <p>${escape(skills.join(", "))}</p>
      <p><a href="./resume.pdf">CV</a> ${socials.map((item) => `<a href="${item.url}">${item.name}</a>`).join(" ")}</p>
    </noscript>`;

// Halaman semua proyek
const projectsTitle = `Semua Proyek | ${name}`;
const projectsAbout = `Daftar lengkap proyek yang dikerjakan ${name}, sendiri maupun bersama tim, beserta peran dan teknologinya.`;
const projectsHead = head
  .slice(0, head.indexOf("\n    <script"))
  .replaceAll(title, projectsTitle)
  .replaceAll(escape(about), escape(projectsAbout))
  .replaceAll(`"${site}"`, `"${site}proyek.html"`)
  .replace('content="profile"', 'content="website"');
const projectsPlain = `<noscript>
      <h1>Semua Proyek</h1>
      ${list(works.Proyek)}
      <p><a href="./">Beranda</a></p>
    </noscript>`;

export default function seo() {
  return {
    name: "seo",
    transformIndexHtml: (html, { path }) => {
      const isProjects = path.endsWith("proyek.html");
      return html
        .replace("<!-- seo:head -->", () => (isProjects ? projectsHead : head))
        .replace("<!-- seo:isi -->", () => (isProjects ? projectsPlain : plain));
    },
    generateBundle() {
      for (const [fileName, source] of Object.entries({ "robots.txt": robots, "sitemap.xml": sitemap, "llms.txt": llms })) {
        this.emitFile({ type: "asset", fileName, source });
      }
    },
  };
}
