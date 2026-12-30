import { HtmlBlock, PageHero } from "../components/Cards";
import { Seo } from "../components/Seo";
import { company } from "../data/company";
import { getPage } from "../lib/pages";

export function About() {
  const page = getPage("gioi-thieu");
  if (!page) return null;

  return (
    <>
      <Seo title={page.title} description={page.description} />
      <PageHero kicker="Về chúng tôi" title={page.h1} text={company.slogan} />
      <section className="section">
        <div className="wrap about-grid">
          {page.image ? <img src={page.image} alt={page.h1} /> : null}
          <HtmlBlock html={page.html} />
        </div>
      </section>
    </>
  );
}
