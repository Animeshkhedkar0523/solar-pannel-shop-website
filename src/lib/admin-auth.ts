import crypto from "crypto";

export const ADMIN_COOKIE_NAME = "rb_admin_session";

function getSecret(): string {
  return process.env.ADMIN_PASSWORD || "razorblink-demo-2026";
}

export function createAdminToken(): string {
  return crypto
    .createHash("sha256")
    .update(`rb-session-v1:${getSecret()}`)
    .digest("hex");
}

export function verifyAdminToken(token: string | undefined): boolean {
  if (!token) return false;
  const expected = createAdminToken();
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyAdminPassword(password: string): boolean {
  const expected = getSecret();
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
