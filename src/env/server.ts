import { createEnv } from "@t3-oss/env-core";
import * as z from "zod";

export const env = createEnv({
	server: {
		DATABASE_URL: z.url(),
		DATABASE_URL_POOLER: z.url(),
		CLERK_SECRET_KEY: z.string(),
		CLERK_PUBLISHABLE_KEY: z.string(),
		CLERK_WEBHOOK_SIGNING_SECRET: z.string(),
	},
	runtimeEnv: process.env,
});
