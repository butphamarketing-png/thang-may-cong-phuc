import { Outlet } from "react-router-dom";
import { company } from "../data/company";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <div className="float-cta">
        <a href={`tel:${company.hotlineTel}`}>Gọi</a>
        <a href={company.zalo} target="_blank" rel="noreferrer">
          Zalo
        </a>
      </div>
    </>
  );
}
