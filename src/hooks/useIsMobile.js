import { useEffect, useState } from "react";

// Matches the CSS drawer breakpoint (see index.css @media max-width: 900px).
const MOBILE_BREAKPOINT = 900;

/**
 * Returns true if the current screen width is less than MOBILE_BREAKPOINT.
 */
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined"
      ? window.innerWidth < MOBILE_BREAKPOINT
      : false
  );

  useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return isMobile;
}
