import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { About } from "./pages/About";
import { Article } from "./pages/Article";
import { Catalogue } from "./pages/Catalogue";
import { Contact } from "./pages/Contact";
import { Home } from "./pages/Home";
import { Listing } from "./pages/Listing";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/gioi-thieu" element={<About />} />
        <Route path="/san-pham" element={<Listing slug="san-pham" type="category" kicker="Sản phẩm" />} />
        <Route path="/dich-vu" element={<Listing slug="dich-vu" type="service" kicker="Dịch vụ" />} />
        <Route path="/du-an" element={<Listing slug="du-an" type="project" kicker="Dự án" />} />
        <Route path="/goc-ky-thuat" element={<Listing slug="goc-ky-thuat" type="news" kicker="Góc kỹ thuật" />} />
        <Route path="/tin-tuc" element={<Listing slug="goc-ky-thuat" type="news" kicker="Góc kỹ thuật" />} />
        <Route path="/catalogue" element={<Catalogue />} />
        <Route path="/lien-he" element={<Contact />} />
        <Route path="/:slug" element={<Article />} />
      </Route>
    </Routes>
  );
}
