import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { cookies } from "next/headers";

export async function proxy(
  request: NextRequest,
  res: NextResponse,
  next: any
) {
  const token = (await cookies()).get("token")?.value;
  if (!token) {
    return NextResponse.redirect(new URL("/home", request.url));
  } else {
    next();
  }
}

export const config = {
  matcher: "/about/:path*",
};
