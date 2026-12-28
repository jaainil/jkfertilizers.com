import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useModalFocus } from "@/hooks/useModalFocus";
import { Link, NavLink } from "react-router-dom";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dish } from "@/components/Dish";
import { company } from "@/data/siteData";
import { products, type Product } from "@/data/products";

const navLink = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-11 items-center gap-1 px-2 text-[1.0625rem] font-semibold underline-offset-8 decoration-2 decoration-cloth hover:underline xl:px-3 ${
    isActive ? "underline" : ""
  }`;

interface NavSubItem {
  label: string;
  path: string;
  tKey?: string;
  description?: string;
}

interface NavItem {
  label: string;
  path?: string;
  tKey?: string;
  children?: NavSubItem[];
}

const navMenu: NavItem[] = [
  { label: "Home", path: "/", tKey: "nav.home" },
  {
    label: "About us",
    tKey: "nav.about",
    children: [
      { label: "About us", path: "/about", tKey: "nav.about", description: "Our legacy, vision, and team commitment" },
      { label: "Our history", path: "/history", tKey: "nav.history", description: "Milestones and growth since 2006" },
    ],
  },
  {
    label: "Products",
    tKey: "nav.product",
    children: [],
  },
  { label: "Our services", path: "/services", tKey: "nav.services" },
  { label: "Blog", path: "/blog", tKey: "nav.blog" },
  { label: "Contact us", path: "/contact", tKey: "nav.contact" },
];

// Categories to merge into a single "Organic & Bio" column.
const ORGANIC_BIO_CATS = ["Organic Fertilizers", "Biofertilizers"];

export interface MegaMenuGroup {
  title: string;
  items: { label: string; path: string; product: Product }[];
}

/** Derives megamenu columns dynamically from the products array.
 *  - "Organic Fertilizers" + "Biofertilizers" are merged into one "Organic & Bio" column.
 */
function buildMegaMenuGroups(): MegaMenuGroup[] {
  const byCategory: Record<string, MegaMenuGroup["items"]> = {};
  for (const p of products) {
    const cat = ORGANIC_BIO_CATS.includes(p.category) ? "Organic & Bio" : (p.category || "Other");
    if (!byCategory[cat]) byCategory[cat] = [];
    byCategory[cat].push({ label: p.title, path: `/products/${p.slug}`, product: p });
  }
  const ORDER = ["Organic & Bio", "Coated Granules", "Base Granules"];
  const orderedKeys = [
    ...ORDER.filter((c) => byCategory[c]),
    ...Object.keys(byCategory).filter((c) => !ORDER.includes(c)).sort(),
  ];
  return orderedKeys.map((title) => ({ title, items: byCategory[title] }));
}

interface DesktopMenuProps {
  label: string;
  to: string;
  className?: string;
  panelClassName: string;
  children: ReactNode;
}

/**
 * A link with a menu. The mouse opens it on hover; keyboard and touch use the arrow button,
 * so tabbing along the bar does not run through every link inside. Escape always closes it.
 */
const DesktopMenu = ({ label, to, className = "", panelClassName, children }: DesktopMenuProps) => {
  const [open, setOpen] = useState<false | "hover" | "click">(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const leaving = useRef<number>(undefined);
  const panelId = useId();

  const close = () => {
    clearTimeout(leaving.current);
    setOpen(false);
  };

  useEffect(() => () => clearTimeout(leaving.current), []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (panel.current?.contains(document.activeElement)) toggle.current?.focus();
      setOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className={`flex items-center ${className}`}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        clearTimeout(leaving.current);
        setOpen((v) => v || "hover");
      }}
      // The delay lets the pointer cross the gap between the bar and the panel.
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") leaving.current = window.setTimeout(close, 200);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <NavLink to={to} onClick={close} className={(state) => `${navLink(state)} pr-0! xl:pr-0!`}>{label}</NavLink>
      <button
        ref={toggle}
        type="button"
        aria-label={`${label} menu`}
        aria-expanded={Boolean(open)}
        aria-controls={panelId}
        onClick={() => setOpen((v) => (v === "click" ? false : "click"))}
        className="grid h-11 w-7 cursor-pointer place-items-center rounded-full"
      >
        <ChevronDown aria-hidden="true" className={`size-4 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        ref={panel}
        id={panelId}
        className={`absolute top-full z-50 transition-[opacity,visibility] duration-150 ${open ? "visible opacity-100" : "invisible opacity-0"} ${panelClassName}`}
        onClick={(e) => (e.target as HTMLElement).closest("a") && close()}
      >
        {children}
      </div>
    </div>
  );
};

const ProductsMenu = () => (
  <DesktopMenu label="Products" to="/products" panelClassName="inset-x-0">
    <div className="on-light bg-white text-ink shadow-[0_24px_40px_-12px_rgba(14,42,27,0.35)]">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_1fr_2fr] gap-10 px-8 py-8">
        {buildMegaMenuGroups().map((group) => (
          <div key={group.title}>
            <p className="font-heading text-xl font-bold text-leaf-deep">{group.title}</p>
            <ul className={`mt-3 grid gap-x-6 gap-y-1 ${group.items.length > 5 ? "grid-cols-2" : ""}`}>
              {group.items.map((item) => (
                <li key={item.path}>
                  <NavLink to={item.path} className="flex items-center gap-3 rounded-lg py-1.5 pr-2 text-base font-medium leading-snug hover:text-leaf-deep">
                    <Dish product={item.product} className="size-10 shrink-0" />
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="dot-border [--dot:var(--color-cloth)]" />
    </div>
  </DesktopMenu>
);

const DropdownSubmenu = ({ item }: { item: NavItem }) => (
  <DesktopMenu label={item.label} to={item.children![0].path} className="relative" panelClassName="left-0 w-80">
    <div className="on-light bg-white p-3 text-ink shadow-[0_24px_40px_-12px_rgba(14,42,27,0.35)]">
      {item.children?.map((subItem) => (
        <NavLink
          key={subItem.path}
          to={subItem.path}
          className="block rounded-lg px-4 py-3 hover:bg-muted"
          data-testid={`nav-sublink-${subItem.label.toLowerCase()}`}
        >
          <span className="font-heading text-lg font-bold">{subItem.label}</span>
          {subItem.description && <span className="block text-base text-muted-foreground">{subItem.description}</span>}
        </NavLink>
      ))}
    </div>
  </DesktopMenu>
);

const Brand = ({ onClick }: { onClick?: () => void }) => (
  <Link to="/" onClick={onClick} className="flex shrink-0 items-center gap-3" data-testid={onClick ? undefined : "site-logo-link"}>
    <span className="grid size-12 place-items-center rounded-full bg-white">
      <img src="/logo.webp" alt="" width="32" height="32" className="size-8 object-contain" decoding="async" />
    </span>
    <span className="font-heading text-[1.625rem] font-extrabold leading-none tracking-tight">{company.name}</span>
  </Link>
);

interface MobileNavDrawerProps {
  mobileOpen: boolean;
  onMobileToggle: () => void;
}

const MobileNavDrawer = ({ mobileOpen, onMobileToggle }: MobileNavDrawerProps) => {
  const dialogRef = useModalFocus(mobileOpen, onMobileToggle);
  return (
    <div
      className={`on-cloth fixed inset-0 z-50 flex flex-col bg-cloth text-white transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:hidden ${
        mobileOpen ? "visible [clip-path:circle(150%_at_calc(100%-2.75rem)_2.25rem)]" : "invisible [clip-path:circle(0%_at_calc(100%-2.75rem)_2.25rem)]"
      }`}
      ref={dialogRef}
      tabIndex={-1}
      data-testid="mobile-navigation-panel"
      aria-modal="true"
      role="dialog"
      aria-label="Navigation menu"
      aria-hidden={!mobileOpen}
      inert={!mobileOpen}
    >
      <div className="flex shrink-0 items-center justify-between bg-leaf px-5 py-3 text-ink on-light">
        <Brand onClick={onMobileToggle} />
        <button type="button" onClick={onMobileToggle} className="grid size-12 place-items-center rounded-full" aria-label="Close menu">
          <X className="size-7" />
        </button>
      </div>

      {/* A tap on empty space closes the menu, as a tap outside a drawer would. */}
      <nav aria-label="Mobile" onClick={(e) => e.target === e.currentTarget && onMobileToggle()} className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
        {navMenu.map((item) =>
          item.children ? (
            <details key={item.label} className="group border-b border-white/25">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between font-heading text-2xl font-bold">
                {item.label}
                <ChevronDown aria-hidden="true" className="size-6 transition-transform group-open:rotate-180" />
              </summary>
              <div className="pb-5">
                {item.tKey === "nav.product" ? (
                  <>
                    {buildMegaMenuGroups().map((group) => (
                      <div key={group.title} className="mt-3">
                        <p className="font-heading text-lg font-bold text-haldi">{group.title}</p>
                        {group.items.map((subItem) => (
                          <NavLink
                            key={subItem.path}
                            to={subItem.path}
                            onClick={onMobileToggle}
                            className="flex min-h-12 items-center gap-3 text-lg"
                            data-testid={`mobile-nav-sublink-${subItem.label.toLowerCase()}`}
                          >
                            <Dish product={subItem.product} className="size-9 shrink-0" />
                            {subItem.label}
                          </NavLink>
                        ))}
                      </div>
                    ))}
                    <NavLink to="/products" onClick={onMobileToggle} className="mt-3 inline-flex min-h-11 items-center text-lg font-bold text-haldi underline underline-offset-4">
                      View all products
                    </NavLink>
                  </>
                ) : (
                  item.children.map((subItem) => (
                    <NavLink
                      key={subItem.path}
                      to={subItem.path}
                      onClick={onMobileToggle}
                      className="flex min-h-12 items-center text-lg"
                      data-testid={`mobile-nav-sublink-${subItem.label.toLowerCase()}`}
                    >
                      {subItem.label}
                    </NavLink>
                  ))
                )}
              </div>
            </details>
          ) : (
            <NavLink
              key={item.path}
              to={item.path!}
              onClick={onMobileToggle}
              className={({ isActive }) =>
                `flex min-h-14 items-center border-b border-white/25 font-heading text-2xl font-bold ${isActive ? "text-haldi" : ""}`
              }
              data-testid={`mobile-nav-link-${item.label.toLowerCase()}`}
            >
              {item.label}
            </NavLink>
          ),
        )}
        <a href={`mailto:${company.emails[0]}`} className="mt-6 inline-flex min-h-11 items-center gap-3 text-lg">
          <Mail aria-hidden="true" className="size-5" /> {company.emails[0]}
        </a>
      </nav>

      <div className="grid shrink-0 grid-cols-2 gap-3 px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3">
        <Button asChild variant="haldi" className="px-3">
          <a href={`tel:${company.phoneRaw}`} data-testid="mobile-call-link">
            <Phone aria-hidden="true" /> {company.phoneDisplay}
          </a>
        </Button>
        <Button asChild variant="outlineLight" className="px-3">
          <Link to="/contact" onClick={onMobileToggle}>Get a quote</Link>
        </Button>
      </div>
    </div>
  );
};

export const SiteNavbar = ({ onMobileToggle, mobileOpen }: { onMobileToggle: () => void; mobileOpen: boolean }) => {
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) onMobileToggle(); };
    closeOnDesktop();
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [mobileOpen, onMobileToggle]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-leaf text-ink">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Brand />
          <nav aria-label="Main" className="hidden items-center lg:flex" data-testid="desktop-navigation">
            {navMenu.filter((item) => item.path !== "/").map((item) => {
              if (item.tKey === "nav.product") {
                return <ProductsMenu key={item.label} />;
              }
              if (item.children) {
                return <DropdownSubmenu key={item.label} item={item} />;
              }
              return (
                <NavLink key={item.path} to={item.path!} className={navLink} data-testid={`nav-link-${item.label.toLowerCase()}`}>
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
          <Button asChild className="hidden min-h-11 px-5 lg:inline-flex" data-testid="header-call-button">
            <a href={`tel:${company.phoneRaw}`}><Phone aria-hidden="true" /> {company.phoneDisplay}</a>
          </Button>
          <button
            type="button"
            className="grid size-12 shrink-0 place-items-center rounded-full lg:hidden"
            onClick={onMobileToggle}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            data-testid="mobile-menu-toggle-button"
          >
            <Menu className="size-7" />
          </button>
        </div>
      </header>
      <MobileNavDrawer mobileOpen={mobileOpen} onMobileToggle={onMobileToggle} />
    </>
  );
};
