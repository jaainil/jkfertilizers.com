import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const DOTS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i / 12) * 2 * Math.PI;
  return { cx: 50 + 43 * Math.cos(angle), cy: 50 + 43 * Math.sin(angle), color: ["var(--color-cloth)", "var(--color-leaf)", "var(--color-haldi)"][i % 3] };
});

const roll = { duration: 1000, easing: "cubic-bezier(0.3, 0, 0.2, 1)" };

/**
 * The logo. When the page changes, granules tumble around it as they do in the plant's
 * rotary drum, and the logo grows back out of the middle.
 */
export const HeaderLogo = () => {
  const { pathname } = useLocation();
  const shown = useRef(pathname);
  const logo = useRef<HTMLImageElement>(null);
  const drum = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const runs = [
      logo.current?.animate([
        { transform: "none" },
        { transform: "scale(0.5)", offset: 0.25 },
        { transform: "scale(0.5)", offset: 0.55 },
        { transform: "none" },
      ], roll),
      drum.current?.animate([
        { opacity: 0, transform: "rotate(0deg) scale(0.7)" },
        { opacity: 1, transform: "rotate(130deg) scale(1)", offset: 0.25 },
        { opacity: 1, transform: "rotate(330deg) scale(1)", offset: 0.6 },
        { opacity: 0, transform: "rotate(450deg) scale(1.15)" },
      ], roll),
    ];
    return () => runs.forEach((run) => run?.cancel());
  }, [pathname]);

  return (
    <span className="relative grid size-12 shrink-0 place-items-center">
      <svg ref={drum} aria-hidden="true" viewBox="0 0 100 100" className="absolute -inset-1.5 opacity-0">
        {DOTS.map(({ cx, cy, color }) => <circle key={`${cx},${cy}`} cx={cx} cy={cy} r="5" fill="none" stroke={color} strokeWidth="4" />)}
      </svg>
      <img ref={logo} src="/logo.webp" alt="" width="48" height="48" className="size-12 object-contain" decoding="async" />
    </span>
  );
};
