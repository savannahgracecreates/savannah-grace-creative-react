import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Content from "./pages/Content";
import Design from "./pages/Design";
import Development from "./pages/Development";
import Art from "./pages/Art";
import Contact from "./pages/Contact";
import CloverCatCafe from "./pages/CloverCatCafe";
import CooperRiverDesign from "./pages/CooperRiverDesign";

const pages = [
  { path: "/", Component: Home, title: "Home | Savannah Grace Creative" },
  { path: "/about", Component: About, title: "About Savannah Grace Creative" },
  { path: "/content", Component: Content, title: "Content | Savannah Grace Creative", inquiry: false },
  { path: "/design", Component: Design, title: "Design | Savannah Grace Creative" },
  { path: "/design/clover-cat-cafe", Component: CloverCatCafe, title: "Clover Cat Cafe | Case Study" },
  {path: "design/cooper-river-design", Component: CooperRiverDesign, title: "50th CRBR Design Concept"},
  { path: "/development", Component: Development, title: "Coding | Savannah Grace Creative" },
  { path: "/art", Component: Art, title: "Art | Savannah Grace Creative" },
  { path: "/contact", Component: Contact, title: "Contact | Savannah Grace Creative", inquiry: false },
];

const oldUrls = {
  "/index.html": "/",
  "/about.html": "/about",
  "/content.html": "/content",
  "/design.html": "/design",
  "/clovercatcafe.html": "/design/clover-cat-cafe",
  "/coding.html": "/development",
  "/art.html": "/art",
  "/contact.html": "/contact",
};

function LegacyRedirect({ to }) {
  const { search, hash } = useLocation();
  return <Navigate to={to + search + hash} replace />;
}

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.title = pages.find(page => page.path === pathname)?.title || "Savannah Grace Creative";
    if (hash) {
      const element = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (element) element.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function NotFound() {
  return (
    <div className="container py-5">
      <h1>Page not found</h1>
      <Link to="/">Return to homepage</Link>
    </div>
  );
}

export function SiteLayout() {
  const { pathname } = useLocation();
  const page = pages.find(item => item.path === pathname);

  return (
    <>
      <RouteEffects />
      <Navbar />
      <main>
        <Routes>
          {pages.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          {Object.entries(oldUrls).map(([from, to]) => (
            <Route key={from} path={from} element={<LegacyRedirect to={to} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer showWorkInquiry={Boolean(page && page.inquiry !== false)} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteLayout />
    </BrowserRouter>
  );
}
