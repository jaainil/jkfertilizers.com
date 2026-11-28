import { lazy, Suspense, useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import ReactGA from "react-ga4";

import { SiteShell } from "@/components/SiteShell";
import { SiteLoader } from "@/components/SiteLoader";
import { RouteProgressBar } from "@/components/RouteProgressBar";
import { PageTransition } from "@/components/PageTransition";
import { Toaster } from "@/components/ui/sonner";
import { HomePage } from "@/components/HomePage";

const AboutPage = lazy(() => import("@/pages/AboutPage").then(({ AboutPage }) => ({ default: AboutPage })));
const HistoryPage = lazy(() => import("@/pages/HistoryPage").then(({ HistoryPage }) => ({ default: HistoryPage })));
const ProductsPage = lazy(() => import("@/pages/ProductsPage").then(({ ProductsPage }) => ({ default: ProductsPage })));
const ProductDetailPage = lazy(() => import("@/pages/ProductDetailPage").then(({ ProductDetailPage }) => ({ default: ProductDetailPage })));
const ServicesPage = lazy(() => import("@/pages/ServicesPage").then(({ ServicesPage }) => ({ default: ServicesPage })));
const BlogPage = lazy(() => import("@/pages/BlogPage").then(({ BlogPage }) => ({ default: BlogPage })));
const BlogPostPage = lazy(() => import("@/pages/BlogPostPage").then(({ BlogPostPage }) => ({ default: BlogPostPage })));
const ServiceDetailPage = lazy(() => import("@/pages/ServiceDetailPage").then(({ ServiceDetailPage }) => ({ default: ServiceDetailPage })));
const ContactPage = lazy(() => import("@/pages/ContactPage").then(({ ContactPage }) => ({ default: ContactPage })));
const PortfolioPage = lazy(() => import("@/pages/PortfolioPage").then(({ PortfolioPage }) => ({ default: PortfolioPage })));
const CommitmentPage = lazy(() => import("@/pages/CommitmentPage").then(({ CommitmentPage }) => ({ default: CommitmentPage })));
const PrivacyPage = lazy(() => import("@/pages/PrivacyPage").then(({ PrivacyPage }) => ({ default: PrivacyPage })));
const ReturnPolicyPage = lazy(() => import("@/pages/ReturnPolicyPage").then(({ ReturnPolicyPage }) => ({ default: ReturnPolicyPage })));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage").then(({ NotFoundPage }) => ({ default: NotFoundPage })));

// Initialize GA4
ReactGA.initialize("G-L1BQM1V3E3");

const AnalyticsTracker = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    // Send GA4 pageview on route change (for Single Page App routing)
    ReactGA.send({ hitType: "pageview", page: pathname + search, title: document.title });
  }, [pathname, search]);

  return null;
};

const AppRoutes = () => (
  <SiteShell>
    <RouteProgressBar />
    <AnalyticsTracker />
    <PageTransition>
      <Suspense fallback={<p role="status" className="mx-auto min-h-[50vh] max-w-7xl px-4 py-12 text-muted-foreground">Loading page…</p>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/commitment" element={<CommitmentPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/confidentiality-privacy" element={<PrivacyPage />} />
          <Route path="/return-policy" element={<ReturnPolicyPage />} />
          <Route path="/refund-policy" element={<ReturnPolicyPage />} />
          <Route path="/refund-and-returns-policy" element={<ReturnPolicyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </PageTransition>
  </SiteShell>
);

export default function App() {
  return (
    <HelmetProvider>
      <SiteLoader />
      <BrowserRouter>
        <AppRoutes />
        <Toaster position="top-right" />
      </BrowserRouter>
    </HelmetProvider>
  );
}