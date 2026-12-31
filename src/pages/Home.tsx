import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { Carousel } from "../components/Carousel";
import { Seo } from "../components/Seo";
import { Slideshow } from "../components/Slideshow";
import { TrustIcon, type IconName } from "../components/TrustIcons";
import { company } from "../data/company";
import { getPage, pagesByType } from "../lib/pages";

const productOrder = [
  "thang-may-tai-khach",
  "thang-may-gia-dinh",
  "thang-may-tai-hang",
  "thang-cuon",
  "thang-may-quan-sat",
  "thang-may-benh-vien",
  "thang-may-tai-thuc-pham",
  "thang-may-tai-o-to",
  "thang-may-tai-rac",
  "thang-may-cho-nguoi-khuyet-tat",
  "linh-kien-thang-may",
];

const featuredProjects = [
  "thi-cong-thang-may-mitsubishi-toa-nha-halo-quan-3",
  "cung-cap-thang-may-gia-dinh-biet-thu-quan-2-uy-tin",
  "bao-tri-thang-may-chung-cu-e-home-dong-sai-gon-1-uy-tin",
  "bao-tri-dinh-ky-sua-chua-thang-cuon-ga-sai-gon-uy-tin",
  "thi-cong-thang-may-biet-thu-quan-7-uy-tin",
  "cung-cap-thang-may-ngan-hang-mb-tan-phu-chuyen-nghiep",
  "du-an-lap-dat-thang-may-quan-khu-7-uy-tin-chuan-ky-thuat",
  "bao-tri-thang-may-khach-san-gold-quan-1-uy-tin",
];

const services = [
  {
    title: "Cung cấp thang máy",
    to: "/san-pham",
    image: "/images/02-cua-cabin-ky-thuat-vien-1797040361.jpg.webp",
    icon: "▣",
  },
  {
    title: "Lắp đặt thang máy",
    to: "/lap-dat-thang-may-khao-sat-quy-trinh-thi-cong-va-kiem-tra-an-toan",
    image: "/images/08-hai-ky-thuat-vien-cabin-1797040569.jpg.webp",
    icon: "⚒",
  },
  {
    title: "Bảo trì thang máy",
    to: "/bao-tri-thang-may-tai-nguoi-thang-gia-dinh-cac-loai",
    image: "/images/07-cabin-tai-hang-1797040487.jpg.webp",
    icon: "☑",
  },
  {
    title: "Cải tạo thang máy",
    to: "/cai-tao-thang-may-cong-phuc-uy-tin-tiet-kiem-chi-phi",
    image: "/images/05-thiet-bi-dai-tu-1797040514.jpg.webp",
    icon: "↗",
  },
  {
    title: "Sửa chữa thang máy",
    to: "/sua-chua-thang-may-dau-hieu-hu-hong-va-cach-xu-ly-an-toan",
    image: "/images/10-tu-dieu-khien-1797040469.jpg.webp",
    icon: "⚙",
  },
  {
    title: "Kiểm định thang máy",
    to: "/kiem-dinh-thang-may-cong-phuc-an-toan-dung-chuan",
    image: "/images/03-bang-dieu-khien-cabin-1797040434.jpg.webp",
    icon: "✓",
  },
];

const trusts: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "An toàn tuyệt đối", text: "Vận hành ổn định" },
  { icon: "award", title: "Chất lượng vượt trội", text: "Bền bỉ theo thời gian" },
  { icon: "team", title: "Đội ngũ chuyên nghiệp", text: "Tận tâm, giàu kinh nghiệm" },
  { icon: "support", title: "Hỗ trợ nhanh chóng", text: "Tư vấn và kỹ thuật" },
  { icon: "price", title: "Giá cả hợp lý", text: "Minh bạch, cạnh tranh" },
  { icon: "service", title: "Dịch vụ toàn diện", text: "Từ lắp đặt đến bảo trì" },
];

const process = [
  { step: "1", title: "Tư vấn nhu cầu", text: "Lắng nghe và tư vấn giải pháp phù hợp" },
  { step: "2", title: "Khảo sát & Báo giá", text: "Khảo sát thực tế, báo giá chi tiết" },
  { step: "3", title: "Thiết kế & Lên phương án", text: "Đưa ra phương án thiết kế tối ưu" },
  { step: "4", title: "Thi công & Lắp đặt", text: "Thực hiện chuyên nghiệp, đúng tiến độ" },
  { step: "5", title: "Nghiệm thu & Bàn giao", text: "Kiểm tra kỹ lưỡng, bàn giao tận tâm" },
  { step: "6", title: "Bảo trì & Hỗ trợ", text: "Bảo trì định kỳ, hỗ trợ kỹ thuật" },
];

const fallbackImage = "/images/02-cua-cabin-ky-thuat-vien-1797040361.jpg.webp";

export function Home() {
  const home = getPage("home");
  const [sent, setSent] = useState(false);
  const products = pagesByType("category").sort(
    (a, b) => productOrder.indexOf(a.slug) - productOrder.indexOf(b.slug),
  );
  const projects = featuredProjects
    .map((slug) => getPage(slug))
    .filter((page): page is NonNullable<typeof page> => Boolean(page));
  const news = pagesByType("news").slice(0, 6);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    const text = `Xin chào Công Phúc, tôi là ${name}. SĐT: ${phone}. Email: ${email}. Nhu cầu: ${message}`;
    window.open(`${company.zalo}?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
  }

  return (
    <>
      <Seo title={home?.title || company.name} description={home?.description} />
      <Slideshow
        slides={[
          { src: "/slides/tet-2027.jpg", alt: "Thông báo lịch nghỉ Tết Dương lịch 2027" },
          { src: "/slides/khuyen-mai-2027.jpg", alt: "Khuyến mãi đầu năm 2027 Thang máy Công Phúc" },
        ]}
      />

      <section className="about-home">
        <div className="wrap about-home-grid">
          <div>
            <p className="section-kicker">Về chúng tôi</p>
            <h2>
              Đồng hành cùng
              <br />
              mọi công trình
            </h2>
            <p>
              Thang Máy Công Phúc cung cấp, lắp đặt, bảo trì, sửa chữa, cải tạo và kiểm định thang máy, mang đến
              giải pháp dịch vụ tổng thể từ tư vấn, lắp đặt đến vận hành ổn định và bảo trì lâu dài.
            </p>
            <p>
              Chúng tôi luôn đặt chất lượng kỹ thuật, an toàn và sự tin cậy lên hàng đầu, để đồng hành cùng khách
              hàng trong từng công trình.
            </p>
            <Link className="btn btn-navy" to="/gioi-thieu">
              Tìm hiểu thêm →
            </Link>
          </div>
          <img
            src="/images/09-ky-thuat-vien-mu-bao-ho-1797040360.jpg.webp"
            alt="Kỹ thuật viên Thang Máy Công Phúc tại cabin thang máy"
          />
        </div>
        <div className="wrap trust-row">
          {trusts.map((item) => (
            <article key={item.title}>
              <TrustIcon name={item.icon} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section pattern-bg">
        <div className="wrap">
          <div className="center-title">
            <p>Dịch vụ</p>
            <h2>Giải pháp thang máy toàn diện</h2>
            <span>Công Phúc cung cấp đa dạng dịch vụ, đáp ứng nhu cầu lắp đặt, bảo trì và cải tạo thang máy.</span>
          </div>
          <Carousel label="Dịch vụ thang máy">
            {services.map((item) => (
              <Link className="media-card" key={item.to} to={item.to}>
                <img src={item.image} alt={item.title} />
                <b className="media-icon">{item.icon}</b>
                <h3>{item.title}</h3>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="section pattern-bg">
        <div className="wrap">
          <div className="center-title">
            <p>Dự án tiêu biểu</p>
            <h2>Khẳng định uy tín qua những công trình thực tế</h2>
          </div>
          <Carousel label="Dự án tiêu biểu">
            {projects.map((item) => (
              <Link className="media-card project-card" key={item.slug} to={`/${item.slug}`}>
                <img src={item.image || fallbackImage} alt={item.h1} />
                <b className="media-icon">▣</b>
                <h3>{item.h1}</h3>
              </Link>
            ))}
          </Carousel>
          <div className="center-action">
            <Link className="btn btn-navy" to="/du-an">
              Xem thêm dự án →
            </Link>
          </div>
        </div>
      </section>

      <section className="section pattern-bg">
        <div className="wrap">
          <div className="center-title">
            <p>Sản phẩm thang máy</p>
            <h2>Giải pháp thang máy cho nhiều loại công trình</h2>
          </div>
          <Carousel label="Sản phẩm thang máy">
            {products.map((item) => (
              <Link className="media-card product-card" key={item.slug} to={`/${item.slug}`}>
                <img src={item.image || fallbackImage} alt={item.h1} />
                <h3>{item.h1}</h3>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="section pattern-bg">
        <div className="wrap">
          <div className="center-title">
            <p>Quy trình làm việc</p>
            <h2>Chuyên nghiệp – Minh bạch – Hiệu quả</h2>
          </div>
          <div className="process-row">
            {process.map((item) => (
              <article key={item.step}>
                <b>{item.step}</b>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section pattern-bg">
        <div className="wrap">
          <div className="center-title">
            <p>Góc kỹ thuật – Tin tức</p>
            <h2>Cập nhật kiến thức, chia sẻ kinh nghiệm và tin tức ngành thang máy</h2>
          </div>
          <Carousel label="Tin tức thang máy" className="news-carousel">
            {news.map((item) => (
              <Link className="news-card" key={item.slug} to={`/${item.slug}`}>
                <img src={item.image || fallbackImage} alt={item.h1} />
                <div>
                  <h3>{item.h1}</h3>
                  <p>{item.excerpt || item.description}</p>
                  <span>Xem thêm →</span>
                </div>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="contact-home">
        <div className="wrap contact-home-grid">
          <div>
            <p className="section-kicker">Liên hệ tư vấn</p>
            <h2>Thang Máy Công Phúc</h2>
            <p>Đồng hành cùng bạn kiến tạo không gian sống hiện đại và an toàn hơn mỗi ngày.</p>
            <ul className="contact-list">
              <li>
                <a href={`tel:${company.hotlineTel}`}>
                  <b>Hotline</b>
                  {company.hotline}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`}>
                  <b>Email</b>
                  {company.email}
                </a>
              </li>
              <li>
                <span>
                  <b>Địa chỉ</b>
                  {company.address}
                </span>
              </li>
            </ul>
            <div className="hero-actions">
              <a className="btn btn-navy" href={`tel:${company.hotlineTel}`}>
                Gọi ngay →
              </a>
              <a className="btn btn-outline-navy" href={company.zalo} target="_blank" rel="noreferrer">
                Gửi yêu cầu →
              </a>
            </div>
          </div>
          <form className="consult-form" onSubmit={onSubmit}>
            <h3>Gửi yêu cầu tư vấn</h3>
            <p>Chúng tôi sẽ liên hệ lại với bạn trong thời gian sớm nhất!</p>
            <input name="name" placeholder="Họ và tên *" required />
            <input name="phone" placeholder="Số điện thoại *" required />
            <input name="email" type="email" placeholder="Email" />
            <textarea name="message" placeholder="Nội dung yêu cầu" rows={4} required />
            <button className="btn btn-navy" type="submit">
              Gửi yêu cầu →
            </button>
            {sent ? <p>Đã mở Zalo để gửi yêu cầu.</p> : null}
          </form>
        </div>
      </section>
    </>
  );
}
