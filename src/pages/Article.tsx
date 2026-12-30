import { Link, useParams } from "react-router-dom";
import { CardGrid, HtmlBlock, PageHero } from "../components/Cards";
import { Seo } from "../components/Seo";
import { categoryCopy, company } from "../data/company";
import { getPage, pagesByType } from "../lib/pages";

export function Article() {
  const { slug = "" } = useParams();
  const page = getPage(slug);

  if (!page) {
    return (
      <section className="section">
        <div className="wrap">
          <h1>Không tìm thấy trang</h1>
          <Link to="/">Về trang chủ</Link>
        </div>
      </section>
    );
  }

  const related =
    page.type === "category"
      ? pagesByType("category")
          .filter((item) => item.slug !== page.slug)
          .sort((a, b) => {
            const order = [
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
            return order.indexOf(a.slug) - order.indexOf(b.slug);
          })
          .slice(0, 3)
      : pagesByType(page.type).filter((item) => item.slug !== page.slug).slice(0, 3);

  return (
    <>
      <Seo title={page.title} description={page.description} />
      <PageHero
        kicker={
          page.type === "category"
            ? "Sản phẩm"
            : page.type === "service"
              ? "Dịch vụ"
              : page.type === "project"
                ? "Dự án"
                : page.type === "news"
                  ? "Góc kỹ thuật"
                  : "Sản phẩm"
        }
        title={page.h1}
        text={page.description}
      />
      <section className="section">
        <div className="wrap article-layout">
          <article>
            {page.image ? <img className="article-cover" src={page.image} alt={page.h1} /> : null}
            {page.type === "category" ? <p className="lead">{categoryCopy[page.slug]}</p> : null}
            {page.html ? <HtmlBlock html={page.html} /> : <p className="lead">{page.description}</p>}
            {page.type === "product" ? <p className="price-note">Giá bán: Liên hệ {company.hotline}</p> : null}
            <div className="hero-actions">
              <a className="btn btn-primary" href={`tel:${company.hotlineTel}`}>
                Gọi tư vấn
              </a>
              <a className="btn btn-outline" href={company.zalo} target="_blank" rel="noreferrer">
                Nhắn Zalo
              </a>
            </div>
          </article>
          <aside className="side-card">
            <h3>Liên hệ nhanh</h3>
            <p>{company.legalName}</p>
            <p>{company.address}</p>
            <p>
              <a href={`tel:${company.hotlineTel}`}>{company.hotline}</a>
            </p>
            <p>
              <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </aside>
        </div>
      </section>
      {related.length ? (
        <section className="section section-alt">
          <div className="wrap">
            <h2 className="related-title">Nội dung liên quan</h2>
            <CardGrid items={related} />
          </div>
        </section>
      ) : null}
    </>
  );
}
