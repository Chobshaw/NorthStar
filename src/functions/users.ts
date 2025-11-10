import { auth } from "@clerk/tanstack-react-start/server";
import { createServerFn } from "@tanstack/react-start";
import { eq } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import { user } from "@/lib/db/schema";

export const getUserId = createServerFn({ method: "GET" }).handler(async () => {
	const { userId: clerkId } = await auth();

	if (!clerkId) {
		throw new Error("Unauthorized: No user session found");
	}

	const db = getDatabase();
	const [{ userId }] = await db
		.select({ userId: user.id.getSQL().mapWith(String) })
		.from(user)
		.where(eq(user.clerkId, clerkId))
		.limit(1);
	return { userId };
});
