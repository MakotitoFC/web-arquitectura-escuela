import { neon } from "@neondatabase/serverless";

let client: ReturnType<typeof neon> | null = null;

export async function query<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  client ??= neon(process.env.DATABASE_URL!);
  return (await client.query(text, params)) as T[];
}

export type Statement = { text: string; params?: unknown[] };

/** Ejecuta varias sentencias de forma atómica (todas o ninguna). */
export async function transaction(statements: Statement[]): Promise<void> {
  client ??= neon(process.env.DATABASE_URL!);
  await client.transaction((txn) => statements.map((s) => txn.query(s.text, s.params ?? [])));
}
