import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { z } from "zod";
import type { Category } from "@/routes/(authenticated)/tasks/-categories/types";
import {
	createTask,
	deleteTask,
	type EditTaskCategorySchema,
	type EditTaskCompletedSchema,
	type EditTaskDescriptionSchema,
	type EditTaskDueDateSchema,
	type EditTaskIsFlaggedSchema,
	type EditTaskIsFocusSchema,
	type EditTaskOrderSchema,
	type EditTaskTitleSchema,
	editTask,
	getTasks,
} from "@/routes/(authenticated)/tasks/-tasks/functions";
import type { Task } from "@/routes/(authenticated)/tasks/-tasks/types";

export const getTasksQueryOptions = ({
	categoryId,
	isCompleted,
	isFlagged,
	isInToday,
	isInBacklog,
}: {
	categoryId?: string;
	isCompleted?: boolean;
	isFlagged?: boolean;
	isInToday?: boolean;
	isInBacklog?: boolean;
} = {}) => ({
	queryKey: [
		"tasks",
		{ categoryId, isCompleted, isFlagged, isInToday, isInBacklog },
	],
	queryFn: () =>
		getTasks({
			data: { categoryId, isCompleted, isFlagged, isInToday, isInBacklog },
		}),
});

type CreateTaskInput = {
	title: string;
	description: string | null;
};

export const useCreateTask = ({
	category,
}: {
	category?: Category | null;
} = {}) => {
	const queryClient = useQueryClient();
	const mutation = useMutation({
		mutationFn: (data: CreateTaskInput) =>
			createTask({ data: { ...data, categoryId: category?.id ?? null } }),
		onMutate: async (newTask) => {
			// Cancel any outgoing refetches
			await queryClient.cancelQueries({ queryKey: ["tasks"] });

			// Snapshot the previous value
			const previousTasks = queryClient.getQueryData<Task[]>(["tasks"]);

			// Optimistically update to the new value
			queryClient.setQueryData<Task[]>(["tasks"], (old = []) => [
				{
					id: `temp-${Date.now()}`,
					title: newTask.title,
					description: newTask.description,
					category: category ?? null,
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
				queryClient.setQueryData(["tasks"], context.previousTasks);
			}
		},
		onSettled: () => {
			// Always refetch after error or success to ensure sync with server
			queryClient.invalidateQueries({ queryKey: ["tasks"] });
		},
	});
	return mutation;
};

export type EditTaskInput =
	| z.infer<typeof EditTaskCompletedSchema>
	| z.infer<typeof EditTaskTitleSchema>
	| z.infer<typeof EditTaskDescriptionSchema>
	| {
			taskId: string;
			editType: "category";
			newValue: Category | null;
	  }
	| z.infer<typeof EditTaskIsFlaggedSchema>
	| z.infer<typeof EditTaskIsFocusSchema>
	| z.infer<typeof EditTaskDueDateSchema>
	| z.infer<typeof EditTaskOrderSchema>;

export const useEditTask = () => {
	const queryClient = useQueryClient();
	const mutation = useMutation({
		mutationFn: (data: EditTaskInput) => {
			if (data.editType === "category") {
				const editData: z.infer<typeof EditTaskCategorySchema> = {
					taskId: data.taskId,
					editType: "category",
					newValue: data.newValue ? data.newValue.id : null,
				};
				return editTask({ data: editData });
			}
			return editTask({ data: data });
		},
		onMutate: async (editData) => {
			// Cancel any outgoing refetches
			await queryClient.cancelQueries({ queryKey: ["tasks"] });

			// Snapshot the previous value
			const previousTasks = queryClient.getQueryData<Task[]>(["tasks"]);

			// Optimistically update to the new value
			queryClient.setQueryData<Task[]>(["tasks"], (old = []) =>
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
							case "category":
								return {
									...task,
									category: editData.newValue ?? null,
								};
							case "is_flagged":
								return { ...task, isFlagged: editData.newValue };
							case "is_focus":
								return { ...task, isFocus: editData.newValue };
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
				queryClient.setQueryData(["tasks"], context.previousTasks);
			}
		},
		onSettled: () => {
			// Always refetch after error or success to ensure sync with server
			queryClient.invalidateQueries({ queryKey: ["tasks"] });
		},
	});
	return mutation;
};

export const useDeleteTask = () => {
	const queryClient = useQueryClient();
	const mutation = useMutation({
		mutationFn: (data: { taskId: string }) => deleteTask({ data: data }),
		onMutate: async (deleteData) => {
			// Cancel any outgoing refetches
			await queryClient.cancelQueries({ queryKey: ["tasks"] });
			// Snapshot the previous value
			const previousTasks = queryClient.getQueryData<Task[]>(["tasks"]);
			// Optimistically update to the new value
			queryClient.setQueryData<Task[]>(["tasks"], (old = []) =>
				old.filter((task) => task.id !== deleteData.taskId),
			);
			// Return a context object with the snapshotted value
			return { previousTasks };
		},
		onError: (_err, _deleteData, context) => {
			// If the mutation fails, use the context returned from onMutate to roll back
			if (context?.previousTasks) {
				queryClient.setQueryData(["tasks"], context.previousTasks);
			}
		},
		onSettled: () => {
			// Always refetch after error or success to ensure sync with server
			queryClient.invalidateQueries({ queryKey: ["tasks"] });
		},
	});
	return mutation;
};
