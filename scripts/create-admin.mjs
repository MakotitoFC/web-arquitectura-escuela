// Uso: node --env-file=.env.local scripts/create-admin.mjs <correo> <contraseña> [rol]
import { randomBytes, scryptSync } from "node:crypto";
import { neon } from "@neondatabase/serverless";

const [email, password, roleName = "admin"] = process.argv.slice(2);
if (!email || !password || password.length < 8) {
  console.error("Uso: create-admin.mjs <correo> <contraseña (mín. 8)> [rol: admin|editor]");
  process.exit(1);
}
const salt = randomBytes(16).toString("hex");
const hash = `${salt}:${scryptSync(password, salt, 64).toString("hex")}`;
const sql = neon(process.env.DATABASE_URL);
const [role] = await sql.query("SELECT id FROM roles WHERE name = $1", [roleName]);
if (!role) {
  console.error(`El rol "${roleName}" no existe.`);
  process.exit(1);
}
await sql.query(
  `INSERT INTO users (email, password_hash, role_id) VALUES ($1, $2, $3)
   ON CONFLICT (email) DO UPDATE SET password_hash = EXCLUDED.password_hash, role_id = EXCLUDED.role_id`,
  [email.toLowerCase(), hash, role.id],
);
console.log(`Usuario listo: ${email.toLowerCase()} (rol ${roleName})`);
