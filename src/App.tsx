import { lazy, Suspense, useEffect } from "react";
import { HelmetProvider } from "react-helmet-async";
import { useLocation, useRoutes } from "react-router-dom";
import ReactGA from "react-ga4";

import { SiteShell } from "@/components/SiteShell";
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

const AnalyticsTracker = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    // Send GA4 pageview on route change (for Single Page App routing)
    ReactGA.send({ hitType: "pageview", page: pathname + search, title: document.title });
  }, [pathname, search]);

  return null;
};

const routes = [
  { path: "/", element: <HomePage /> },
  { path: "/about", element: <AboutPage /> },
  { path: "/history", element: <HistoryPage /> },
  { path: "/products", element: <ProductsPage /> },
  { path: "/products/:slug", element: <ProductDetailPage /> },
  { path: "/services", element: <ServicesPage /> },
  { path: "/services/:slug", element: <ServiceDetailPage /> },
  { path: "/blog", element: <BlogPage /> },
  { path: "/blog/:slug", element: <BlogPostPage /> },
  { path: "/portfolio", element: <PortfolioPage /> },
  { path: "/commitment", element: <CommitmentPage /> },
  { path: "/privacy", element: <PrivacyPage /> },
  { path: "/return-policy", element: <ReturnPolicyPage /> },
  { path: "/contact", element: <ContactPage /> },
  { path: "*", element: <NotFoundPage /> },
];

export const staticPagePaths = routes
  .map(({ path }) => path)
  .filter((path) => path.startsWith("/") && !path.includes(":"));

const AppRoutes = () => {
  const page = useRoutes(routes);

  return (
    <SiteShell>
      <RouteProgressBar />
      <AnalyticsTracker />
      <PageTransition>
        <Suspense fallback={<p role="status" className="mx-auto min-h-[50vh] max-w-7xl px-4 py-12 text-muted-foreground">Loading page…</p>}>
          {page}
        </Suspense>
      </PageTransition>
    </SiteShell>
  );
};

export default function App() {
  return (
    <HelmetProvider>
      <AppRoutes />
      <Toaster position="top-right" />
    </HelmetProvider>
  );
}