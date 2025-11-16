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
			orderIndex: task.orderIndex,
		})
		.from(task)
		.where(eq(task.userId, userId))
		.orderBy(desc(task.orderIndex), desc(task.createdAt));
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
	orderIndex: number;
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
					orderIndex: Date.now() / 1000,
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
	editType: z.literal("is_completed"),
	newValue: z.boolean(),
});

const EditTaskTitleSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("title"),
	newValue: z.string().min(2).max(100),
});

const EditTaskDescriptionSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("description"),
	newValue: z.string().max(500).nullable(),
});

const EditTaskDueDateSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("due_date"),
	newValue: z.date().nullable(),
});

const EditTaskOrderSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("order_index"),
	newValue: z.number(),
});

const EditTaskRequestSchema = z.discriminatedUnion("editType", [
	EditTaskCompletedSchema,
	EditTaskTitleSchema,
	EditTaskDescriptionSchema,
	EditTaskDueDateSchema,
	EditTaskOrderSchema,
]);

type EditTaskInput = z.infer<typeof EditTaskRequestSchema>;

export const editTask = createServerFn({ method: "POST" })
	.inputValidator(EditTaskRequestSchema)
	.handler(async ({ data }) => {
		const { userId } = await getUserId();
		const db = getDatabase();
		switch (data.editType) {
			case "is_completed":
				await db
					.update(task)
					.set({
						completedAt: data.newValue ? new Date() : null,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "title":
				await db
					.update(task)
					.set({
						title: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "description":
				await db
					.update(task)
					.set({
						description: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "due_date":
				await db
					.update(task)
					.set({
						dueDate: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "order_index":
				await db
					.update(task)
					.set({
						orderIndex: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			default:
				break;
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
				old
					.map((task) => {
						if (task.id !== editData.taskId) return task;

						switch (editData.editType) {
							case "is_completed":
								return {
									...task,
									isCompleted: editData.newValue,
									completedAt: editData.newValue ? new Date() : null,
								};
							case "title":
								return { ...task, title: editData.newValue };
							case "description":
								return { ...task, description: editData.newValue };
							case "due_date":
								return { ...task, dueDate: editData.newValue };
							case "order_index":
								return { ...task, orderIndex: editData.newValue };
							default:
								return task;
						}
					})
					.sort((a, b) => b.orderIndex - a.orderIndex),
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
