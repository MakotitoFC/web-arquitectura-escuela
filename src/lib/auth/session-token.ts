import { jwtVerify } from "jose";

export const SESSION_COOKIE = "admin_session";
export const SESSION_SECONDS = 60 * 60 * 24 * 7;

export function authSecret() {
  return new TextEncoder().encode(process.env.AUTH_SECRET!);
}

/** Devuelve el id de usuario de un token válido, o null. Sin acceso a BD (apto para proxy). */
export async function verifyToken(token: string | undefined): Promise<string | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, authSecret());
    return payload.sub ?? null;
  } catch {
    return null;
  }
}
