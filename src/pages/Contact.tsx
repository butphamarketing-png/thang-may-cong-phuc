import { FormEvent, useState } from "react";
import { PageHero } from "../components/Cards";
import { Seo } from "../components/Seo";
import { company } from "../data/company";

export function Contact() {
  const [sent, setSent] = useState(false);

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
      <Seo
        title="Liên hệ Thang Máy Công Phúc | Hotline 0362 280 102"
        description="Liên hệ Thang Máy Công Phúc để khảo sát, báo giá lắp đặt, bảo trì và sửa chữa thang máy tại TP.HCM."
      />
      <PageHero kicker="Liên hệ" title="Tư vấn và khảo sát tận nơi" text={company.address} />
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <h2>{company.legalName}</h2>
            <p>{company.address}</p>
            <p>
              Hotline: <a href={`tel:${company.hotlineTel}`}>{company.hotline}</a>
              {" · "}
              <a href={`tel:${company.hotline2Tel}`}>{company.hotline2}</a>
            </p>
            <p>
              Email: <a href={`mailto:${company.email}`}>{company.email}</a>
            </p>
            <p>Giờ làm việc: {company.hours}</p>
            <p>MST: {company.taxCode}</p>
            <iframe title="Bản đồ Thang Máy Công Phúc" src={company.mapsEmbed} loading="lazy" />
          </div>
          <form className="consult-form" onSubmit={onSubmit}>
            <h3>Gửi yêu cầu tư vấn</h3>
            <p>Chúng tôi sẽ liên hệ lại với bạn trong thời gian sớm nhất!</p>
            <input name="name" placeholder="Họ và tên *" required />
            <input name="phone" placeholder="Số điện thoại *" required />
            <input name="email" type="email" placeholder="Email" />
            <textarea name="message" placeholder="Nội dung yêu cầu" rows={5} required />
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
