import { auth } from "@clerk/tanstack-react-start/server";

/**
 * Gets the current user's application userId from Clerk publicMetadata.
 * This userId corresponds to the user.id in your Postgres database.
 *
 * @throws {Error} If user is not authenticated or userId is not set
 */
export async function getUserId(): Promise<string> {
	const { isAuthenticated, sessionClaims } = await auth();

	if (!isAuthenticated) {
		throw new Error("Unauthorized: No user session found");
	}

	const userId = sessionClaims.userId;

	if (!userId) {
		throw new Error(
			"User ID not found in session. This may iuser was created before metadata sync was implemented.",
		);
	}

	return userId;
}

/**
 * Gets the current user's Clerk ID.
 *
 * @throws {Error} If user is not authenticated
 */
export async function getClerkId(): Promise<string> {
	const { userId: clerkId } = await auth();

	if (!clerkId) {
		throw new Error("Unauthorized: No user session found");
	}

	return clerkId;
}
