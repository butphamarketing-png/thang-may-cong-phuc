import fs from "node:fs";

const missing = [
  "/images/tieu-chuan-ky-thuat-thang-may-2.jpg",
  "/images/cung-cap-thang-may-ngan-hang-mb-tan-phu-1.jpg",
  "/images/hau-qua-khong-bao-tri-thang-may-2.jpg",
  "/images/loi-ich-lap-dat-thang-may-nha-anh-hieu-3.jpg",
];

const pages = JSON.parse(fs.readFileSync("src/data/pages.json", "utf8"));
for (const page of pages) {
  const found = [...(page.html || "").matchAll(/src="(\/images\/[^"]+)"/g)].map((m) => m[1]);
  const fallback = page.image && fs.existsSync(`public${page.image}`) ? page.image : found.find((src) => fs.existsSync(`public${src}`));
  for (const src of missing) {
    if ((page.html || "").includes(src) || page.image === src) {
      console.log(page.slug, src, "->", fallback || "REMOVE");
      if (fallback) {
        page.html = page.html.split(src).join(fallback);
        if (page.image === src) page.image = fallback;
      }
    }
  }
}
fs.writeFileSync("src/data/pages.json", JSON.stringify(pages, null, 2));
