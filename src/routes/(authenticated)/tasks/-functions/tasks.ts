import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createServerFn } from "@tanstack/react-start";
import { and, desc, eq, isNotNull } from "drizzle-orm";
import { z } from "zod";
import { getUserId } from "@/functions/users";
import { getDatabase } from "@/lib/db";
import { task } from "@/lib/db/schema";

export const getTasks = createServerFn({ method: "GET" }).handler(async () => {
	const { userId } = await getUserId();
	const db = getDatabase();
	return db
		.select({
			id: task.id,
			title: task.title,
			description: task.description,
			isFlagged: task.isFlagged,
			dueDate: task.dueDate,
			isCompleted: isNotNull(task.completedAt).mapWith(Boolean),
			completedAt: task.completedAt,
		})
		.from(task)
		.where(eq(task.userId, userId))
		.orderBy(desc(task.createdAt));
});

export const getTasksQueryOptions = () => ({
	queryKey: ["tasks", "all"],
	queryFn: () => getTasks(),
});

export const createTask = createServerFn({ method: "POST" })
	.inputValidator(
		z.object({
			title: z.string().min(2).max(100),
			description: z.string().max(500).nullable(),
		}),
	)
	.handler(async ({ data }) => {
		const { userId } = await getUserId();
		const db = getDatabase();
		await db.insert(task).values({
			userId: userId,
			title: data.title,
			description: data.description,
		});
	});

type Task = {
	id: string;
	title: string;
	description: string | null;
	isFlagged: boolean;
	dueDate: Date | null;
	isCompleted: boolean;
	completedAt: Date | null;
};

export const useCreateTask = () => {
	const queryClient = useQueryClient();
	const mutation = useMutation({
		mutationFn: (data: { title: string; description: string | null }) =>
			createTask({ data: data }),
		onMutate: async (newTask) => {
			// Cancel any outgoing refetches
			await queryClient.cancelQueries({ queryKey: ["tasks", "all"] });

			// Snapshot the previous value
			const previousTasks = queryClient.getQueryData<Task[]>(["tasks", "all"]);

			// Optimistically update to the new value
			queryClient.setQueryData<Task[]>(["tasks", "all"], (old = []) => [
				{
					id: `temp-${Date.now()}`,
					title: newTask.title,
					description: newTask.description,
					isFlagged: false,
					dueDate: null,
					isCompleted: false,
					completedAt: null,
				},
				...old,
			]);

			// Return a context object with the snapshotted value
			return { previousTasks };
		},
		onError: (_err, _newTask, context) => {
			// If the mutation fails, use the context returned from onMutate to roll back
			if (context?.previousTasks) {
				queryClient.setQueryData(["tasks", "all"], context.previousTasks);
			}
		},
		onSettled: () => {
			// Always refetch after error or success to ensure sync with server
			queryClient.invalidateQueries({ queryKey: ["tasks", "all"] });
		},
	});
	return mutation;
};

const EditTaskCompletedSchema = z.object({
	taskId: z.uuid(),
	edit_type: z.literal("is_completed"),
	new_value: z.boolean(),
});

const EditTaskTitleSchema = z.object({
	taskId: z.uuid(),
	edit_type: z.literal("title"),
	new_value: z.string().min(2).max(100),
});

const EditTaskDescriptionSchema = z.object({
	taskId: z.uuid(),
	edit_type: z.literal("description"),
	new_value: z.string().max(500).nullable(),
});

const EditTaskDueDateSchema = z.object({
	taskId: z.uuid(),
	edit_type: z.literal("due_date"),
	new_value: z.date().nullable(),
});

type EditTaskInput =
	| z.infer<typeof EditTaskCompletedSchema>
	| z.infer<typeof EditTaskTitleSchema>
	| z.infer<typeof EditTaskDescriptionSchema>
	| z.infer<typeof EditTaskDueDateSchema>;

export const editTask = createServerFn({ method: "POST" })
	.inputValidator(
		z.discriminatedUnion("edit_type", [
			EditTaskCompletedSchema,
			EditTaskTitleSchema,
			EditTaskDescriptionSchema,
			EditTaskDueDateSchema,
		]),
	)
	.handler(async ({ data }) => {
		const { userId } = await getUserId();
		const db = getDatabase();
		switch (data.edit_type) {
			case "is_completed":
				await db
					.update(task)
					.set({
						completedAt: data.new_value ? new Date() : null,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "title":
				await db
					.update(task)
					.set({
						title: data.new_value,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "description":
				await db
					.update(task)
					.set({
						description: data.new_value,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "due_date":
				await db
					.update(task)
					.set({
						dueDate: data.new_value,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
		}
	});

export const useEditTask = () => {
	const queryClient = useQueryClient();
	const mutation = useMutation({
		mutationFn: (data: EditTaskInput) => editTask({ data: data }),
		onMutate: async (editData) => {
			// Cancel any outgoing refetches
			await queryClient.cancelQueries({ queryKey: ["tasks", "all"] });

			// Snapshot the previous value
			const previousTasks = queryClient.getQueryData<Task[]>(["tasks", "all"]);

			// Optimistically update to the new value
			queryClient.setQueryData<Task[]>(["tasks", "all"], (old = []) =>
				old.map((task) => {
					if (task.id !== editData.taskId) return task;

					switch (editData.edit_type) {
						case "is_completed":
							return {
								...task,
								isCompleted: editData.new_value,
								completedAt: editData.new_value ? new Date() : null,
							};
						case "title":
							return { ...task, title: editData.new_value };
						case "description":
							return { ...task, description: editData.new_value };
						case "due_date":
							return { ...task, dueDate: editData.new_value };
						default:
							return task;
					}
				}),
			);

			// Return a context object with the snapshotted value
			return { previousTasks };
		},
		onError: (_err, _editData, context) => {
			// If the mutation fails, use the context returned from onMutate to roll back
			if (context?.previousTasks) {
				queryClient.setQueryData(["tasks", "all"], context.previousTasks);
			}
		},
		onSettled: () => {
			// Always refetch after error or success to ensure sync with server
			queryClient.invalidateQueries({ queryKey: ["tasks", "all"] });
		},
	});
	return mutation;
};

export const deleteTask = createServerFn({ method: "POST" })
	.inputValidator(z.object({ taskId: z.uuid() }))
	.handler(async ({ data }) => {
		const { userId } = await getUserId();
		const db = getDatabase();
		await db
			.delete(task)
			.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
	});

export const useDeleteTask = () => {
	const queryClient = useQueryClient();
	const mutation = useMutation({
		mutationFn: (data: { taskId: string }) => deleteTask({ data: data }),
		onMutate: async (deleteData) => {
			// Cancel any outgoing refetches
			await queryClient.cancelQueries({ queryKey: ["tasks", "all"] });
			// Snapshot the previous value
			const previousTasks = queryClient.getQueryData<Task[]>(["tasks", "all"]);
			// Optimistically update to the new value
			queryClient.setQueryData<Task[]>(["tasks", "all"], (old = []) =>
				old.filter((task) => task.id !== deleteData.taskId),
			);
			// Return a context object with the snapshotted value
			return { previousTasks };
		},
		onError: (_err, _deleteData, context) => {
			// If the mutation fails, use the context returned from onMutate to roll back
			if (context?.previousTasks) {
				queryClient.setQueryData(["tasks", "all"], context.previousTasks);
			}
		},
		onSettled: () => {
			// Always refetch after error or success to ensure sync with server
			queryClient.invalidateQueries({ queryKey: ["tasks", "all"] });
		},
	});
	return mutation;
};
