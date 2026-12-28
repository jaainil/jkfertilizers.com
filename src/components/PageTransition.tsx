import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/** Focus an element that is not normally focusable, so keyboards and screen readers continue from it. */
const moveFocus = (element: HTMLElement) => {
  if (!element.hasAttribute("tabindex")) element.tabIndex = -1;
  element.style.outline = "none";
  element.focus({ preventScroll: true });
};

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const { pathname, hash } = useLocation();
  const shown = useRef(pathname + hash);

  useLayoutEffect(() => {
    // The browser places focus itself on the first load.
    const navigated = shown.current !== pathname + hash;
    shown.current = pathname + hash;

    if (!hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (!hash && !navigated) return;

    // Pages load lazily, so the heading or the target of a deep link may not exist yet.
    let frame = 0;
    const giveUp = performance.now() + 4000;
    const seek = () => {
      const target = hash
        ? document.getElementById(decodeURIComponent(hash.slice(1)))
        : document.querySelector<HTMLElement>("#main-content h1");
      if (target) {
        if (hash) target.scrollIntoView({ behavior: "instant" });
        if (navigated) moveFocus(target);
      } else if (performance.now() < giveUp) frame = requestAnimationFrame(seek);
    };
    seek();
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return <>{children}</>;
};
