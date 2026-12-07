"use client";

import { usePathname } from "next/navigation";
import { routes } from "@/resources";
import NotFound from "@/app/not-found";

interface RouteGuardProps {
  children: React.ReactNode;
}

// Shows a page only when its route is switched on in once-ui.config.ts.
// The check runs during rendering (no effect, no spinner), so each exported
// HTML file holds the page's text for search engines and link previews.
// Password protection was removed: GitHub Pages has no server to check it.
function isRouteEnabled(pathname: string | null): boolean {
  if (!pathname) return false;
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;

  if (path in routes) {
    return routes[path as keyof typeof routes];
  }

  const dynamicRoutes = ["/blog", "/work"] as const;
  return dynamicRoutes.some((route) => path.startsWith(route) && routes[route]);
}

const RouteGuard: React.FC<RouteGuardProps> = ({ children }) => {
  const pathname = usePathname();
  return isRouteEnabled(pathname) ? <>{children}</> : <NotFound />;
};

export { RouteGuard };
