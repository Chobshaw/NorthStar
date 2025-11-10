import { createEnv } from "@t3-oss/env-core";
import * as z from "zod";

export const env = createEnv({
	clientPrefix: "VITE_",
	client: {
		VITE_CLERK_PUBLISHABLE_KEY: z.string(),
		VITE_CLERK_SIGN_IN_URL: z.string(),
	},
	runtimeEnv: import.meta.env,
});
