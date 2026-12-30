import { mkdirSync, readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";

const root = "C:/Users/Admin/Downloads/Thang Máy Công Phúc";
const htmlDir = join(root, "_source/html");
const imgDir = join(root, "public/images");
const dataDir = join(root, "src/data");
mkdirSync(imgDir, { recursive: true });
mkdirSync(dataDir, { recursive: true });

const productCats = new Set([
  "thang-may-tai-khach",
  "thang-may-gia-dinh",
  "thang-may-quan-sat",
  "thang-may-benh-vien",
  "thang-may-tai-o-to",
  "thang-may-tai-hang",
  "thang-may-tai-rac",
  "thang-may-tai-thuc-pham",
  "thang-may-cho-nguoi-khuyet-tat",
  "thang-cuon",
  "linh-kien-thang-may",
]);

const serviceSlugs = new Set([
  "bao-gia-thang-may-cong-phuc-chi-tiet-moi-nhat",
  "bao-tri-thang-may-tai-nguoi-thang-gia-dinh-cac-loai",
  "dai-tu-thang-may-cong-phuc-uy-tin-an-toan",
  "bao-tri-thang-may-tai-thuc-pham-uy-tin",
  "bao-tri-thang-may-tai-hang-tai-o-to-uy-tin",
  "cai-tao-thang-may-cong-phuc-uy-tin-tiet-kiem-chi-phi",
  "ve-sinh-thang-may-cong-phuc-chuyen-nghiep-sach-se",
  "kiem-dinh-thang-may-cong-phuc-an-toan-dung-chuan",
  "lap-the-tu-thang-may-kiem-soat-an-ninh-hieu-qua",
]);

const newsSlugs = new Set([
  "cac-dau-hieu-thang-may-sap-gap-su-co",
  "hau-qua-khi-khong-bao-tri-thang-may",
  "cac-tieu-chuan-ky-thuat-can-dam-bao",
  "nen-chon-thang-may-nhap-khau-hay-lien-doanh",
  "xuong-san-xuat-thang-may-cong-phuc-uy-tin-chat-luong-cao",
  "lap-dat-thang-may-khao-sat-quy-trinh-thi-cong-va-kiem-tra-an-toan",
  "thang-may-gia-dinh-cach-chon-bo-tri-ho-thang-va-luu-y-an-toan",
  "bao-tri-thang-may-hang-muc-kiem-tra-va-dau-hieu-can-xu-ly-som",
  "sua-chua-thang-may-dau-hieu-hu-hong-va-cach-xu-ly-an-toan",
  "thang-may-tai-khach-cach-chon-cho-toa-nha-va-van-phong",
  "kiem-dinh-thang-may-khi-nao-can-lam-va-chuan-bi-gi",
  "cai-tao-thang-may-khi-nao-can-lam-hang-muc-va-quy-trinh",
]);

function decode(html) {
  return html
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function meta(html, name) {
  const re = new RegExp(`<meta[^>]+(?:name|property)="${name}"[^>]+content="([^"]*)"`, "i");
  const re2 = new RegExp(`<meta[^>]+content="([^"]*)"[^>]+(?:name|property)="${name}"`, "i");
  return decode((html.match(re) || html.match(re2) || [])[1] || "");
}

function titleOf(html) {
  return decode((html.match(/<title>([^<]*)<\/title>/i) || [])[1] || "");
}

function h1Of(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  return m ? decode(m[1].replace(/<[^>]+>/g, "").trim()) : "";
}

function extractContent(html) {
  const start = html.indexOf('id="toc-content"');
  if (start >= 0) {
    const open = html.indexOf(">", start) + 1;
    const end = html.indexOf('<div class="share">', open);
    if (end > open) return html.slice(open, end);
  }
  const about = html.indexOf('class="content-main');
  if (about >= 0) {
    const open = html.indexOf(">", about) + 1;
    const end = html.indexOf('<div class="content-ft">', open);
    if (end > open) return html.slice(open, end);
  }
  const prod = html.match(/class="desc-pro-detail[^"]*"[^>]*>([\s\S]*?)<\/div>/i);
  if (prod) return prod[1];
  return "";
}

function textExcerpt(html, max = 180) {
  const text = decode(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

function classify(slug) {
  if (slug === "home") return "home";
  if (["gioi-thieu", "san-pham", "dich-vu", "goc-ky-thuat", "lien-he", "catalogue", "du-an", "tin-tuc"].includes(slug)) {
    return "page";
  }
  if (productCats.has(slug)) return "category";
  if (slug === "thang-may-tai-khach-tai-trong-300kg") return "product";
  if (serviceSlugs.has(slug)) return "service";
  if (newsSlugs.has(slug)) return "news";
  return "project";
}

function localName(url) {
  try {
    const u = new URL(url);
    const base = u.pathname.split("/").filter(Boolean).pop() || "image";
    return base.replace(/[^a-zA-Z0-9._-]/g, "-");
  } catch {
    return "image";
  }
}

const imageMap = new Map();

async function download(url) {
  if (!url || !url.startsWith("http")) return "";
  if (imageMap.has(url)) return imageMap.get(url);
  const name = localName(url);
  const dest = join(imgDir, name);
  const publicPath = `/images/${name}`;
  imageMap.set(url, publicPath);
  if (existsSync(dest)) return publicPath;
  try {
    const res = await fetch(url);
    if (!res.ok || !res.body) return url;
    await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
    return publicPath;
  } catch {
    return url;
  }
}

function collectImages(html) {
  const urls = new Set();
  for (const m of html.matchAll(/https:\/\/thangmaycongphuc\.com\/[^"' )\s>]+/g)) {
    const url = m[0].replace(/&amp;/g, "&");
    if (/\.(jpg|jpeg|png|webp|gif)(\.webp)?$/i.test(url) || url.includes("/upload/") || url.includes("/thumbs/") || url.includes("/watermarks/")) {
      urls.add(url.split("?")[0]);
    }
  }
  return [...urls];
}

function rewriteHtml(html) {
  let out = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/\sstyle="[^"]*"/gi, "")
    .replace(/\sdata-[a-z0-9-]+="[^"]*"/gi, "")
    .replace(/<h1(\s|>)/gi, "<h2$1")
    .replace(/<\/h1>/gi, "</h2>");
  out = out.replace(/https:\/\/thangmaycongphuc\.com\/[^"' )\s>]+/g, (url) => imageMap.get(url) || url);
  out = out.replace(/href="\/([^"]+)"/g, 'href="/$1"');
  out = out.replace(/href="(?!https?:|\/|#|mailto:|tel:)([^"]+)"/g, 'href="/$1"');
  return out.trim();
}

const files = readdirSync(htmlDir).filter((f) => f.endsWith(".html"));
const pages = [];

for (const file of files) {
  const slug = file.replace(/\.html$/, "");
  const html = readFileSync(join(htmlDir, file), "utf8");
  const content = extractContent(html);
  const og = meta(html, "og:image");
  pages.push({
    slug: slug === "home" ? "" : slug,
    fileSlug: slug,
    type: classify(slug),
    title: titleOf(html),
    h1: h1Of(html) || titleOf(html),
    description: meta(html, "description"),
    imageRemote: og,
    excerpt: textExcerpt(content || meta(html, "description")),
    contentHtml: content,
  });
}

const extras = [
  "https://thangmaycongphuc.com/upload/photo/tmcp-1770713029.png",
  "https://thangmaycongphuc.com/upload/photo/480c0199efe261bc38f3-1770107447-1770278564.jpg",
  "https://thangmaycongphuc.com/upload/photo/cong-ty-tnhh-thang-may-cong-phuc-1770860322.png",
  "https://thangmaycongphuc.com/upload/photo/thang-may-cong-phuc-1-1770881858.png",
  "https://thangmaycongphuc.com/upload/news/catalog-1774746754.png",
  "https://thangmaycongphuc.com/upload/file/catalogue-1774746754.pdf",
  "https://thangmaycongphuc.com/upload/filemanager/files/Catalogue.pdf",
];

const allImages = new Set(extras);
for (const page of pages) {
  if (page.imageRemote) allImages.add(page.imageRemote);
  for (const url of collectImages(page.contentHtml)) allImages.add(url);
}

console.log("Downloading", allImages.size, "assets...");
let n = 0;
for (const url of allImages) {
  n++;
  const local = await download(url);
  if (n % 20 === 0) console.log(`  ${n}/${allImages.size}`);
}

for (const page of pages) {
  page.image = page.imageRemote ? imageMap.get(page.imageRemote) || page.imageRemote : "";
  page.html = rewriteHtml(page.contentHtml);
  delete page.contentHtml;
  delete page.imageRemote;
}

pages.sort((a, b) => a.fileSlug.localeCompare(b.fileSlug));
writeFileSync(join(dataDir, "pages.json"), JSON.stringify(pages, null, 2));
writeFileSync(
  join(dataDir, "assets.json"),
  JSON.stringify(
    {
      logo: imageMap.get("https://thangmaycongphuc.com/upload/photo/tmcp-1770713029.png"),
      favicon: imageMap.get("https://thangmaycongphuc.com/upload/photo/480c0199efe261bc38f3-1770107447-1770278564.jpg"),
      hero1: imageMap.get("https://thangmaycongphuc.com/upload/photo/cong-ty-tnhh-thang-may-cong-phuc-1770860322.png"),
      hero2: imageMap.get("https://thangmaycongphuc.com/upload/photo/thang-may-cong-phuc-1-1770881858.png"),
      catalogueCover: imageMap.get("https://thangmaycongphuc.com/upload/news/catalog-1774746754.png"),
      cataloguePdf:
        imageMap.get("https://thangmaycongphuc.com/upload/file/catalogue-1774746754.pdf") ||
        imageMap.get("https://thangmaycongphuc.com/upload/filemanager/files/Catalogue.pdf"),
    },
    null,
    2,
  ),
);
console.log("Wrote", pages.length, "pages");
