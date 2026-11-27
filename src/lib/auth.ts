import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export type PortalDoctorId = "ahmed" | "ebrahim";

export const PORTAL_COOKIE_NAME = "aet_portal_session";
const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  return (
    process.env.PORTAL_SESSION_SECRET ||
    "aet-clinics-local-dev-secret-change-in-production"
  );
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function verifyDoctorPasscode(
  doctorId: PortalDoctorId,
  passcode: string,
): boolean {
  const provided = passcode.trim();
  if (!provided) return false;

  const perDoctor =
    doctorId === "ebrahim"
      ? process.env.PORTAL_PASSCODE_EBRAHIM
      : process.env.PORTAL_PASSCODE_AHMED;

  const expected = perDoctor || process.env.PORTAL_PASSCODE || "AET-2026";
  return safeEqual(provided, expected);
}

export function createSessionToken(doctorId: PortalDoctorId): string {
  const exp = Date.now() + SESSION_MAX_AGE_SEC * 1000;
  const payload = Buffer.from(
    JSON.stringify({ doctorId, exp }),
    "utf8",
  ).toString("base64url");
  const sig = createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined,
): { doctorId: PortalDoctorId } | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  if (!payload || !sig) return null;

  const expectedSig = createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  if (!safeEqual(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as { doctorId?: string; exp?: number };

    if (
      (parsed.doctorId === "ahmed" || parsed.doctorId === "ebrahim") &&
      typeof parsed.exp === "number" &&
      parsed.exp > Date.now()
    ) {
      return { doctorId: parsed.doctorId };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getPortalSession(): Promise<{
  doctorId: PortalDoctorId;
} | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(PORTAL_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export async function requirePortalAuth(): Promise<NextResponse | null> {
  const session = await getPortalSession();
  if (!session) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401 },
    );
  }
  return null;
}

export function getPortalCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SEC,
  };
}
