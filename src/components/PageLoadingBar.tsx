import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

/**
 * Shows that the next page is on its way. While its code downloads, React keeps the old page
 * on screen, so without this a tap on a slow connection seems to do nothing.
 */
export const PageLoadingBar = () => {
  const { pathname } = useLocation();
  const [requested, setRequested] = useState(pathname);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // The address changes at once; `pathname` follows only when the new page is ready to show.
    const readAddress = () => setTimeout(() => setRequested(window.location.pathname));
    const events = ["click", "submit", "popstate"];
    events.forEach((name) => window.addEventListener(name, readAddress));
    return () => events.forEach((name) => window.removeEventListener(name, readAddress));
  }, []);

  // A redirect changes the address without a click.
  useEffect(() => setRequested(window.location.pathname), [pathname]);

  const waiting = requested !== pathname;
  useEffect(() => {
    if (!waiting) return;
    // Most pages arrive sooner than this, and a flash would only distract.
    const timer = setTimeout(() => setVisible(true), 200);
    return () => {
      clearTimeout(timer);
      setVisible(false);
    };
  }, [waiting]);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 top-0 z-[60]">
      {visible && (
        <>
          <span className="sr-only">Loading page</span>
          <div className="h-1.5 overflow-hidden bg-cloth-deep"><div className="loading-bar h-full w-2/5 rounded-full bg-haldi" /></div>
        </>
      )}
    </div>
  );
};
