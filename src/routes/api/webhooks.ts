import { clerkClient } from "@clerk/tanstack-react-start/server";
import {
	verifyWebhook,
	type WebhookEvent,
} from "@clerk/tanstack-react-start/webhooks";
import { createFileRoute } from "@tanstack/react-router";
import type { InferInsertModel } from "drizzle-orm";
import { getDatabase } from "@/lib/db";
import { user } from "@/lib/db/schema";

export const Route = createFileRoute("/api/webhooks")({
	server: {
		handlers: {
			POST: async ({ request }) => {
				let event: WebhookEvent;
				try {
					event = await verifyWebhook(request);
				} catch (err) {
					console.error("Webhook verification failed:", err);
					return new Response("Invalid webhook signature", { status: 401 });
				}

				const db = getDatabase();

				try {
					switch (event.type) {
						case "user.created": {
							const firstName = event.data.first_name;
							const lastName = event.data.last_name;
							const email = event.data.email_addresses?.[0]?.email_address;

							if (!firstName || !lastName || !email) {
								console.error("Missing required user data:", {
									firstName,
									lastName,
									email,
								});
								return new Response(
									JSON.stringify({
										error:
											"Missing required fields: firstName, lastName, or email",
									}),
									{
										status: 400,
										headers: { "Content-Type": "application/json" },
									},
								);
							}
							const clerkId = event.data.id;
							const newUser: InferInsertModel<typeof user> = {
								clerkId,
								firstName,
								lastName,
								email,
							};
							const [insertedUser] = await db
								.insert(user)
								.values(newUser)
								.returning({ userId: user.id });

							if (!insertedUser) {
								throw new Error("Failed to insert user");
							}

							const client = clerkClient();
							await client.users.updateUserMetadata(clerkId, {
								publicMetadata: {
									userId: insertedUser.userId,
								},
							});

							console.log(
								`User created: clerkId=${clerkId}, userId=${insertedUser.userId}`,
							);
							break;
						}
						case "user.updated": {
							// TODO: Implement user update logic
							console.log(`User updated: ${event.data.id}`);
							break;
						}
						case "user.deleted": {
							// TODO: Implement user deletion logic
							console.log(`User deleted: ${event.data.id}`);
							break;
						}
						default:
							console.log(`Unhandled webhook event: ${event.type}`);
					}

					return new Response(
						JSON.stringify({ received: true, type: event.type }),
						{
							status: 200,
							headers: { "Content-Type": "application/json" },
						},
					);
				} catch (err) {
					console.error("Error processing webhook:", err);
					return new Response(
						JSON.stringify({ error: "Failed to process webhook" }),
						{
							status: 500,
							headers: { "Content-Type": "application/json" },
						},
					);
				}
			},
		},
	},
});
