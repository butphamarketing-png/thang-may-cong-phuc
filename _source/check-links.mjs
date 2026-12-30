import fs from "node:fs";

const pages = JSON.parse(fs.readFileSync("src/data/pages.json", "utf8"));
const slugs = new Set([
  "",
  "gioi-thieu",
  "san-pham",
  "dich-vu",
  "du-an",
  "goc-ky-thuat",
  "tin-tuc",
  "catalogue",
  "lien-he",
  "home",
]);
for (const page of pages) {
  slugs.add(page.slug);
  slugs.add(page.fileSlug);
}

const broken = new Map();
const images = new Set();
for (const page of pages) {
  const html = page.html || "";
  for (const match of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const path = match[1].replace(/\/$/, "") || "/";
    const slug = path.replace(/^\//, "");
    if (path !== "/" && !slugs.has(slug)) {
      if (!broken.has(path)) broken.set(path, new Set());
      broken.get(path).add(page.slug);
    }
  }
  for (const match of html.matchAll(/src="(\/images\/[^"]+)"/g)) {
    images.add(match[1]);
  }
  if (page.image) images.add(page.image);
}

const missingImages = [...images].filter((src) => !fs.existsSync(`public${decodeURIComponent(src)}`));
console.log("pages", pages.length);
console.log("broken links", broken.size);
for (const [path, from] of broken) {
  console.log(path, "from", [...from].slice(0, 6).join(", "));
}
console.log("missing images", missingImages.length);
for (const src of missingImages.slice(0, 30)) console.log(src);
