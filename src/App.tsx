import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import Home from "./pages/Home";

// Code-split secondary routes so the home page loads fast.
const Projects = lazy(() => import("./pages/Projects"));
const Reviews = lazy(() => import("./pages/Reviews"));
const Services = lazy(() => import("./pages/Services"));
const Blog = lazy(() => import("./pages/Blog"));
const Terms = lazy(() => import("./pages/Terms"));
const Contact = lazy(() => import("./pages/Contact"));

function PageFallback() {
  return (
    <div className="grid min-h-[70dvh] place-items-center pt-[72px]" aria-label="Loading page">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-white/15 border-t-fuchsia-400" />
        <p className="mt-4 text-sm font-semibold text-violet-100/60">Loading Darlington Script…</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-dvh bg-[#07030f] text-violet-50">
      <Nav />
      <main>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/services" element={<Services />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
