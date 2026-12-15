import { type NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifyToken } from "@/lib/auth/session-token";

export async function proxy(request: NextRequest) {
  const userId = await verifyToken(request.cookies.get(SESSION_COOKIE)?.value);
  const isLoginRoute = request.nextUrl.pathname === "/admin/login";

  if (!userId && !isLoginRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  if (userId && isLoginRoute) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
