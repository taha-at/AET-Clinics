import { NextResponse } from "next/server";
import {
  PORTAL_COOKIE_NAME,
  createSessionToken,
  getPortalCookieOptions,
  verifyDoctorPasscode,
  type PortalDoctorId,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      doctorId?: string;
      passcode?: string;
    };

    const doctorId: PortalDoctorId =
      body.doctorId === "ebrahim" ? "ebrahim" : "ahmed";
    const passcode = body.passcode ?? "";

    if (!verifyDoctorPasscode(doctorId, passcode)) {
      return NextResponse.json(
        { ok: false, error: "Invalid clinic passcode." },
        { status: 401 },
      );
    }

    const token = createSessionToken(doctorId);
    const response = NextResponse.json({ ok: true, doctorId });
    response.cookies.set(PORTAL_COOKIE_NAME, token, getPortalCookieOptions());
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid login payload." },
      { status: 400 },
    );
  }
}

