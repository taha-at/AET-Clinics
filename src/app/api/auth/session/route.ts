import { NextResponse } from "next/server";
import { getPortalSession } from "@/lib/auth";

export async function GET() {
  const session = await getPortalSession();
  return NextResponse.json({
    authenticated: Boolean(session),
    doctorId: session?.doctorId ?? null,
  });
}

