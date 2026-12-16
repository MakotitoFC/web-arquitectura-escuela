import { redirect } from "next/navigation";
import { query } from "@/lib/db";
import { getSessionUserId } from "@/lib/auth/session";

export type PermissionCode =
  | "admin.access"
  | "news.create"
  | "news.update"
  | "news.delete"
  | "gallery.create"
  | "gallery.update"
  | "gallery.delete"
  | "categories.create"
  | "users.manage"
  | "settings.manage";

/** Exige sesión iniciada y el permiso `admin.access` (entrar al panel). */
export async function requireAdmin() {
  const userId = await getSessionUserId();
  if (!userId) redirect("/admin/login");

  const [user] = await query<{ id: string; email: string; role: string }>(
    `SELECT u.id, u.email, r.name AS role
     FROM users u JOIN roles r ON r.id = u.role_id
     WHERE u.id = $1`,
    [userId],
  );
  if (!user) redirect("/admin/login");

  const rows = await query<{ code: string }>(
    `SELECT p.code
     FROM users u
     JOIN role_permissions rp ON rp.role_id = u.role_id
     JOIN permissions p ON p.id = rp.permission_id
     WHERE u.id = $1`,
    [userId],
  );
  const permissions = new Set(rows.map((r) => r.code));

  if (!permissions.has("admin.access")) redirect("/admin/acceso-denegado");

  return { user, permissions };
}

/** Igual que requireAdmin, y además exige un permiso concreto. */
export async function requirePermission(code: PermissionCode) {
  const session = await requireAdmin();
  if (!session.permissions.has(code)) redirect("/admin/acceso-denegado");
  return session;
}
