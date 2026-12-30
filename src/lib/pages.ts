import pagesJson from "../data/pages.json";
import assetsJson from "../data/assets.json";

export type PageType = "home" | "page" | "category" | "product" | "service" | "project" | "news";

export type SitePage = {
  slug: string;
  fileSlug: string;
  type: PageType;
  title: string;
  h1: string;
  description: string;
  excerpt: string;
  image: string;
  html: string;
};

export const pages = pagesJson as SitePage[];
export const assets = assetsJson as {
  logo: string;
  favicon: string;
  hero1: string;
  hero2: string;
  catalogueCover: string;
  cataloguePdf: string;
};

export function getPage(slug: string) {
  return pages.find((page) => page.fileSlug === slug || page.slug === slug);
}

export function pagesByType(type: PageType) {
  return pages.filter((page) => page.type === type);
}

export const nav = [
  { to: "/", label: "Trang chủ" },
  { to: "/gioi-thieu", label: "Giới thiệu" },
  { to: "/san-pham", label: "Sản phẩm" },
  { to: "/dich-vu", label: "Dịch vụ" },
  { to: "/du-an", label: "Dự án" },
  { to: "/catalogue", label: "Catalogue" },
  { to: "/goc-ky-thuat", label: "Góc kỹ thuật" },
  { to: "/lien-he", label: "Liên hệ" },
];
