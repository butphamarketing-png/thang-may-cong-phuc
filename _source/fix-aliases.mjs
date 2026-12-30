import fs from "node:fs";
import { createWriteStream, existsSync } from "node:fs";
import { pipeline } from "node:stream/promises";
import { Readable } from "node:stream";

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

const pages = JSON.parse(fs.readFileSync("src/data/pages.json", "utf8"));
for (const page of pages) {
  for (const [from, to] of Object.entries(aliases)) {
    page.html = (page.html || "").split(`href="${from}"`).join(`href="${to}"`);
  }
}
fs.writeFileSync("src/data/pages.json", JSON.stringify(pages, null, 2));

const downloads = [
  ["https://thangmaycongphuc.com/upload/filemanager/images/cung-cap-thang-may-ngan-hang-mb-tan-phu-1.jpg", "public/images/cung-cap-thang-may-ngan-hang-mb-tan-phu-1.jpg"],
  ["https://thangmaycongphuc.com/upload/filemanager/images/loi-ich-lap-dat-thang-may-nha-anh-hieu-3.jpg", "public/images/loi-ich-lap-dat-thang-may-nha-anh-hieu-3.jpg"],
  ["https://thangmaycongphuc.com/images/hau-qua-khong-bao-tri-thang-may-2.jpg", "public/images/hau-qua-khong-bao-tri-thang-may-2.jpg"],
  ["https://thangmaycongphuc.com/images/tieu-chuan-ky-thuat-thang-may-2.jpg", "public/images/tieu-chuan-ky-thuat-thang-may-2.jpg"],
];

for (const [url, dest] of downloads) {
  try {
    const res = await fetch(url);
    const type = res.headers.get("content-type") || "";
    if (!res.ok || !res.body || type.includes("text/html")) {
      console.log("FAIL", res.status, type, url);
      continue;
    }
    await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
    console.log("saved", dest, fs.statSync(dest).size);
  } catch (error) {
    console.log("ERR", url, error.message);
  }
}

console.log("aliases updated");
console.log("exists mb", existsSync("public/images/cung-cap-thang-may-ngan-hang-mb-tan-phu-1.jpg"));
