import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { company } from "../data/company";
import { assets, nav, pagesByType } from "../lib/pages";

const categoryOrder = [
  "thang-may-gia-dinh",
  "thang-may-tai-khach",
  "thang-may-quan-sat",
  "thang-may-benh-vien",
  "thang-may-tai-hang",
  "thang-may-tai-thuc-pham",
  "thang-may-tai-o-to",
  "thang-may-tai-rac",
  "thang-may-cho-nguoi-khuyet-tat",
  "thang-cuon",
  "linh-kien-thang-may",
];

export function Header() {
  const [open, setOpen] = useState(false);
  const categories = pagesByType("category").sort(
    (a, b) => categoryOrder.indexOf(a.slug) - categoryOrder.indexOf(b.slug),
  );
  const services = pagesByType("service");

  return (
    <header className="site-header">
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span>
            <i className="ico-pin" aria-hidden="true" />
            {company.address}
          </span>
          <a href={`mailto:${company.email}`}>
            <i className="ico-mail" aria-hidden="true" />
            {company.email}
          </a>
        </div>
      </div>
      <div className="wrap header-main">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <img src={assets.logo} alt={company.legalName} />
          <span className="brand-copy">
            <strong className="brand-full">{company.legalName}</strong>
            <strong className="brand-short">{company.name}</strong>
            <em>{company.slogan}</em>
          </span>
        </Link>
        <a className="hotline-btn" href={`tel:${company.hotlineTel}`}>
          <span className="hotline-icon" aria-hidden="true">
            ☎
          </span>
          <span>
            <small>Hotline tư vấn:</small>
            <b>{company.hotline}</b>
          </span>
        </a>
        <button className="menu-btn" type="button" onClick={() => setOpen((v) => !v)} aria-label="Mở menu">
          Menu
        </button>
      </div>
      <nav className={`nav ${open ? "open" : ""}`}>
        <div className="wrap nav-inner">
          {nav.map((item) => {
            const dropdown =
              item.to === "/san-pham" ? categories : item.to === "/dich-vu" ? services : null;
            return (
              <div className={`nav-item ${dropdown ? "has-dropdown" : ""}`} key={item.to}>
                <NavLink to={item.to} end={item.to === "/"} onClick={() => setOpen(false)}>
                  {item.label}
                  {dropdown ? <span className="caret">▾</span> : null}
                </NavLink>
                {dropdown ? (
                  <div className="dropdown">
                    {dropdown.map((page) => (
                      <Link key={page.slug} to={`/${page.slug}`} onClick={() => setOpen(false)}>
                        {page.h1}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
