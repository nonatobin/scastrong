import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const hostname = request.headers.get("host") || "";

  // Redirect nonatobin.com and nona4scaboard.com to scastrong.com
  if (
    hostname.includes("nonatobin.com") ||
    hostname.includes("nona4scaboard.com")
  ) {
    const url = new URL(request.url);
    url.hostname = "scastrong.com";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)",
};
