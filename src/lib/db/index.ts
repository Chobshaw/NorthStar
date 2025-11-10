import { Pool } from "@neondatabase/serverless";
import { createServerOnlyFn } from "@tanstack/react-start";
import { drizzle } from "drizzle-orm/neon-serverless";
import { env } from "@/env/server";

let db: ReturnType<typeof drizzle>;

export const getDatabase = createServerOnlyFn(() => {
	if (!db) {
		const pool = new Pool({ connectionString: env.DATABASE_URL_POOLER });
		db = drizzle(pool);
		console.log("Database initialized");
	}
	return db;
});
