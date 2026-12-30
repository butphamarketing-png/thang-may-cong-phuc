import fs from "node:fs";
import path from "node:path";

const pages = JSON.parse(fs.readFileSync("src/data/pages.json", "utf8"));
const images = new Set();
for (const page of pages) {
  if (page.image) images.add(page.image);
  for (const match of (page.html || "").matchAll(/src="(\/images\/[^"]+)"/g)) images.add(match[1]);
}

const missing = [];
const htmlFakes = [];
for (const src of images) {
  const file = path.join("public", decodeURIComponent(src));
  if (!fs.existsSync(file)) {
    missing.push(src);
    continue;
  }
  const head = fs.readFileSync(file).subarray(0, 20).toString("utf8").toLowerCase();
  if (head.includes("<!doctype") || head.includes("<html")) htmlFakes.push(src);
}
console.log("referenced", images.size);
console.log("missing", missing.length);
missing.forEach((src) => console.log(" missing", src));
console.log("html fakes", htmlFakes.length);
htmlFakes.forEach((src) => console.log(" fake", src));
