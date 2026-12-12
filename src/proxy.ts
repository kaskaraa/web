import { NextResponse, type NextRequest } from "next/server";
import { securityHeaders } from "./security-headers";

// Old URLs. Redirected here, not in next.config.ts, because Next.js leaves headers() off configured redirects.
const legacy: Record<string, string> = {
  "/about/team": "/#team",
  "/team": "/#team",
  "/partnership": "/",
  "/investment": "/",
  "/comingsoon": "/",
  "/applications/clinical": "/",
  "/applications/research": "/",
};

export function proxy(request: NextRequest) {
  const url = new URL(legacy[request.nextUrl.pathname], request.url);
  url.search = request.nextUrl.search; // configured redirects kept the query string too
  const response = NextResponse.redirect(url, 308);
  for (const { key, value } of securityHeaders) response.headers.set(key, value);
  return response;
}

export const config = {
  matcher: ["/about/team", "/team", "/partnership", "/investment", "/comingsoon", "/applications/clinical", "/applications/research"],
};
