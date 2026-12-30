import { PageHero } from "../components/Cards";
import { Seo } from "../components/Seo";
import { assets } from "../lib/pages";

export function Catalogue() {
  return (
    <>
      <Seo title="Catalogue Thang Máy Công Phúc" description="Tải catalogue sản phẩm và dịch vụ thang máy Công Phúc." />
      <PageHero kicker="Tài liệu" title="Catalogue" text="Xem hoặc tải catalogue sản phẩm thang máy Công Phúc." />
      <section className="section">
        <div className="wrap catalogue-box">
          {assets.catalogueCover ? <img src={assets.catalogueCover} alt="Catalogue Thang Máy Công Phúc" /> : null}
          <div>
            <h2>Catalogue sản phẩm</h2>
            <p>Tài liệu giới thiệu các dòng thang máy và dịch vụ của Công Phúc.</p>
            <a className="btn btn-primary" href={assets.cataloguePdf} target="_blank" rel="noreferrer">
              Mở catalogue PDF
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
