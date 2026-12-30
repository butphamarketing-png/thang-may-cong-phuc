import { Link } from "react-router-dom";
import { company } from "../data/company";
import { assets } from "../lib/pages";

const quickLinks = [
  { to: "/gioi-thieu", label: "Giới thiệu" },
  { to: "/dich-vu", label: "Dịch vụ" },
  { to: "/san-pham", label: "Sản phẩm" },
  { to: "/du-an", label: "Dự án tiêu biểu" },
  { to: "/goc-ky-thuat", label: "Tin tức" },
  { to: "/lien-he", label: "Liên hệ" },
];

function Socials() {
  return (
    <div className="socials">
      <a href={company.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
        f
      </a>
      <a href={company.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok">
        ♪
      </a>
      <a href={company.zalo} target="_blank" rel="noreferrer" aria-label="Zalo">
        Zalo
      </a>
      <a href={company.maps} target="_blank" rel="noreferrer" aria-label="Bản đồ">
        ⌖
      </a>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <div className="footer-brand-row">
            <img src={assets.logo} alt={company.name} />
            <div>
              <strong>THANG MÁY CÔNG PHÚC</strong>
              <em>An toàn – Bền bỉ – Hiện đại</em>
            </div>
          </div>
          <p>
            Công Phúc cam kết mang đến giải pháp thang máy chất lượng cao, dịch vụ chuyên nghiệp và đồng hành lâu
            dài cùng khách hàng.
          </p>
          <Socials />
        </div>
        <div>
          <h3>Thông tin liên hệ</h3>
          <p>
            Hotline:
            <a href={`tel:${company.hotlineTel}`}>{company.hotline}</a>
            <a href={`tel:${company.hotline2Tel}`}>{company.hotline2}</a>
          </p>
          <p>
            Email:
            <a href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          <p>Địa chỉ: {company.address}</p>
          <p>
            Zalo:
            <a href={company.zalo} target="_blank" rel="noreferrer">
              zalo.me/{company.hotlineTel}
            </a>
          </p>
        </div>
        <div>
          <h3>Liên kết nhanh</h3>
          {quickLinks.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap footer-bottom-inner">
          <span>© {new Date().getFullYear()} Thang Máy Công Phúc. All rights reserved.</span>
          <span>Thiết kế website bởi Công Phúc</span>
          <Socials />
        </div>
      </div>
    </footer>
  );
}
