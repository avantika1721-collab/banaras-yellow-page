const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";

/** True when listings should persist in Postgres (e.g. Vercel with `DATABASE_URL` set). */
export function databaseConfigured(): boolean {
  return databaseUrl !== "";
}

const cache = globalThis as unknown as { dbPool?: import("pg").Pool };

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<T[]> {
  if (!databaseConfigured()) {
    throw new Error("DATABASE_URL is not set");
  }
  const pg = await import("pg");
  cache.dbPool ??= new pg.default.Pool({ connectionString: databaseUrl, max: 5 });
  return (await cache.dbPool.query(text, params)).rows as T[];
}