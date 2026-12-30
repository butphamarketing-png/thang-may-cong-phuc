import { readdirSync, readFileSync, writeFileSync, existsSync, unlinkSync, createWriteStream } from "node:fs";
import { join } from "node:path";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";

const root = "C:/Users/Admin/Downloads/Thang Máy Công Phúc";
const htmlDir = join(root, "_source/html");
const imgDir = join(root, "public/images");
const pagesPath = join(root, "src/data/pages.json");

function localName(url) {
  const base = new URL(url).pathname.split("/").filter(Boolean).pop() || "image";
  return base.replace(/[()]/g, "-").replace(/[^a-zA-Z0-9._-]/g, "-");
}

function isHtmlFile(path) {
  const buf = readFileSync(path);
  const head = buf.subarray(0, 20).toString("utf8").toLowerCase();
  return head.includes("<!doctype") || head.includes("<html");
}

const originals = new Set();
for (const file of readdirSync(htmlDir).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(join(htmlDir, file), "utf8");
  for (const match of html.matchAll(/https:\/\/thangmaycongphuc\.com\/[^"'>\s]+/g)) {
    const url = match[0].replace(/&amp;/g, "&").split("?")[0];
    if (/\.(jpg|jpeg|png|webp|gif)(\.webp)?$/i.test(url)) originals.add(url);
  }
}

const parenUrls = [...originals].filter((url) => /[()]/.test(url));
console.log("paren urls", parenUrls.length);

async function download(url, dest) {
  const encoded = url.replace(/\(/g, "%28").replace(/\)/g, "%29");
  const res = await fetch(encoded);
  const type = res.headers.get("content-type") || "";
  if (!res.ok || !res.body || type.includes("text/html")) {
    throw new Error(`${res.status} ${type} ${encoded}`);
  }
  await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
}

const rewrite = new Map();
for (const url of parenUrls) {
  const name = localName(url);
  const dest = join(imgDir, name);
  const publicPath = `/images/${name}`;
  const brokenGuess = `/images/${name.replace(/-(\d)-\.(jpg|jpeg|png|webp)$/i, "-$1).$2")}`;
  rewrite.set(brokenGuess, publicPath);
  rewrite.set(`/images/${decodeURIComponent(new URL(url).pathname.split("/").pop()).replace(/[()]/g, (ch) => (ch === "(" ? "-" : ")"))}`, publicPath);

  if (existsSync(dest) && !isHtmlFile(dest)) {
    console.log("ok", name);
    continue;
  }
  try {
    await download(url, dest);
    if (isHtmlFile(dest)) {
      unlinkSync(dest);
      throw new Error("html body");
    }
    console.log("downloaded", name);
  } catch (error) {
    console.log("FAIL", url, error.message);
  }
}

let pages = readFileSync(pagesPath, "utf8");
for (const [from, to] of rewrite) {
  pages = pages.split(from).join(to);
}

const aliases = {
  "/dich-vu-sua-chua-thang-may": "/sua-chua-thang-may-dau-hieu-hu-hong-va-cach-xu-ly-an-toan",
  "/thi-cong-thang-may": "/lap-dat-thang-may-khao-sat-quy-trinh-thi-cong-va-kiem-tra-an-toan",
  "/cung-cap-thang-may": "/san-pham",
  "/dich-vu-lap-dat-thang-may": "/lap-dat-thang-may-khao-sat-quy-trinh-thi-cong-va-kiem-tra-an-toan",
  "/dich-vu-thang-may": "/dich-vu",
  "/du-an-thang-may": "/du-an",
  "/dich-vu-thi-cong-thang-may": "/lap-dat-thang-may-khao-sat-quy-trinh-thi-cong-va-kiem-tra-an-toan",
  "/bang-gia-thang-may": "/bao-gia-thang-may-cong-phuc-chi-tiet-moi-nhat",
};
for (const [from, to] of Object.entries(aliases)) {
  pages = pages.split(`href="${from}"`).join(`href="${to}"`);
}

writeFileSync(pagesPath, pages);

for (const file of readdirSync(imgDir)) {
  const path = join(imgDir, file);
  if (isHtmlFile(path)) {
    unlinkSync(path);
    console.log("removed html fake", file);
  }
}

console.log("done");
console.log("rewrites", [...rewrite.entries()].slice(0, 20));
