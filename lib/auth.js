import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const SECRET = new TextEncoder().encode(
  process.env.SESSION_SECRET || "dev-only-secret-change-in-production"
);
const COOKIE = "sp_session";

export async function createSession(user) {
  const token = await new SignJWT({
    uid: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(SECRET);

  cookies().set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}

export async function getSession() {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, SECRET);
    return payload; // { uid, role, name, email }
  } catch {
    return null;
  }
}

export function clearSession() {
  cookies().set(COOKIE, "", { maxAge: 0, path: "/" });
}

export async function requireRole(role) {
  const session = await getSession();
  if (!session || session.role !== role) return null;
  return session;
}
