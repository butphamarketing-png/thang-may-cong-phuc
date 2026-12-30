import { MouseEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { SitePage } from "../lib/pages";

export function PageHero({ kicker, title, text }: { kicker?: string; title: string; text?: string }) {
  return (
    <section className="page-hero">
      <div className="wrap">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h1>{title}</h1>
        {text ? <p>{text}</p> : null}
      </div>
    </section>
  );
}

export function CardGrid({ items }: { items: SitePage[] }) {
  return (
    <div className="card-grid">
      {items.map((item) => (
        <Link className="card" key={item.fileSlug} to={`/${item.slug}`}>
          <div className="card-media">
            {item.image ? <img src={item.image} alt={item.h1} /> : <div className="card-fallback" />}
          </div>
          <div className="card-body">
            <h3>{item.h1}</h3>
            <p>{item.excerpt || item.description}</p>
            <span>Xem chi tiết →</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function HtmlBlock({ html }: { html: string }) {
  const navigate = useNavigate();

  function onClick(event: MouseEvent<HTMLDivElement>) {
    const target = (event.target as HTMLElement).closest("a");
    if (!target) return;
    const href = target.getAttribute("href");
    if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) {
      return;
    }
    if (href.startsWith("/")) {
      event.preventDefault();
      navigate(href);
    }
  }

  return <div className="prose" onClick={onClick} dangerouslySetInnerHTML={{ __html: html }} />;
}
