import fs from "node:fs";

const pages = JSON.parse(fs.readFileSync("src/data/pages.json", "utf8"));
const oldAddresses = [
  "Số 3/26/23/9 Đường Số 1, Khu Phố 1, Phường Bình Hưng Hoà, Quận Bình Tân",
  "Số 3/26/23/9 Đường Số 1, Khu Phố 1, Phường Bình Hưng Hòa, Quận Bình Tân",
];
const next = "Số 5/59 Đường Hồ Văn Long, Kp 5, Phường Bình Tân, TP.HCM";
let hits = 0;
for (const page of pages) {
  for (const old of oldAddresses) {
    if ((page.html || "").includes(old) || (page.description || "").includes(old) || (page.excerpt || "").includes(old)) {
      hits += 1;
      page.html = (page.html || "").split(old).join(next);
      page.description = (page.description || "").split(old).join(next);
      page.excerpt = (page.excerpt || "").split(old).join(next);
      console.log(page.slug);
    }
  }
  page.html = (page.html || "").replace(/href="#"/g, 'href="/lien-he"');
}
fs.writeFileSync("src/data/pages.json", JSON.stringify(pages, null, 2));
console.log("updated pages", hits);
