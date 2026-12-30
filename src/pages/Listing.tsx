import { CardGrid, PageHero } from "../components/Cards";
import { Seo } from "../components/Seo";
import { getPage, pagesByType, type PageType } from "../lib/pages";

type ListingProps = {
  slug: string;
  type: PageType;
  kicker: string;
};

export function Listing({ slug, type, kicker }: ListingProps) {
  const page = getPage(slug);
  const items = pagesByType(type).sort((a, b) => {
    if (type !== "category") return 0;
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
  });

  return (
    <>
      <Seo title={page?.title || kicker} description={page?.description} />
      <PageHero kicker={kicker} title={page?.h1 || kicker} text={page?.description} />
      <section className="section">
        <div className="wrap">
          <CardGrid items={items} />
        </div>
      </section>
    </>
  );
}
