import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { getUserId } from "@/functions/users";
import { getDatabase } from "@/lib/db";
import { category } from "@/lib/db/schema";

export const getCategories = createServerFn({ method: "GET" }).handler(
	async () => {
		const { userId } = await getUserId();
		const db = getDatabase();
		return db
			.select({
				id: category.id,
				name: category.name,
				color: category.color,
			})
			.from(category)
			.where(eq(category.userId, userId))
			.orderBy(category.name);
	},
);

export const getCategoriesQueryOptions = () => ({
	queryKey: ["categories"],
	queryFn: () => getCategories(),
});

const CreateCategorySchema = z.object({
	name: z.string().min(2).max(100),
	color: z.enum(["red", "blue", "green", "yellow", "purple", "orange", "gray"]),
});

export const createCategory = createServerFn({ method: "POST" })
	.inputValidator(CreateCategorySchema)
	.handler(async ({ data }) => {
		const { userId } = await getUserId();
		const db = getDatabase();
		await db.insert(category).values({
			userId,
			name: data.name,
			color: data.color,
		});
	});

type Category = {
	id: string;
	name: string;
	color: string;
};

export const useCreateCategory = () => {
	const queryClient = useQueryClient();
	const mutation = useMutation({
		mutationFn: (data: z.infer<typeof CreateCategorySchema>) =>
			createCategory({ data }),
		onMutate: async (newCategory) => {
			// Cancel any outgoing refetches
			await queryClient.cancelQueries({ queryKey: ["categories"] });

			// Snapshot the previous value
			const previousCategories = queryClient.getQueryData<Category[]>([
				"categories",
			]);

			// Optimistically update to the new value
			queryClient.setQueryData<Category[]>(["categories"], (old = []) => [
				{
					id: `temp-${Date.now()}`,
					name: newCategory.name,
					color: newCategory.color,
				},
				...old,
			]);

			// Return a context object with the snapshotted value
			return { previousCategories };
		},
		onError: (_err, _newCategory, context) => {
			// If the mutation fails, use the context returned from onMutate to roll back
			if (context?.previousCategories) {
				queryClient.setQueryData(["categories"], context.previousCategories);
			}
		},
		onSettled: () => {
			queryClient.invalidateQueries({ queryKey: ["categories"] });
		},
	});
	return mutation;
};
