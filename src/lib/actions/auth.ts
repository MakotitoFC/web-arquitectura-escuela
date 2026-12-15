"use server";

import { redirect } from "next/navigation";
import { query } from "@/lib/db";
import { createSession, destroySession, verifyPassword } from "@/lib/auth/session";

export type AuthActionState = { error: string } | null;

export async function signIn(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Ingresa tu correo y contraseña." };
  }

  const [user] = await query<{ id: string; password_hash: string }>(
    "SELECT id, password_hash FROM users WHERE email = $1",
    [email],
  );

  if (!user || !(await verifyPassword(password, user.password_hash))) {
    return { error: "Credenciales inválidas." };
  }

  await createSession(user.id);
  redirect("/admin");
}

export async function signOut() {
  await destroySession();
  redirect("/");
}
