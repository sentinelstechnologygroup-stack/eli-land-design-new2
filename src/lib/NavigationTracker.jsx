// src/lib/NavigationTracker.jsx
// Navigation observer placeholder (analytics removed)

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function NavigationTracker() {
  const location = useLocation();

  useEffect(() => {
    // Future analytics hook location
    // console.debug("Route changed:", location.pathname);
  }, [location]);

  return null;
}
