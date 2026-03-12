import type { UseMutationResult } from "@tanstack/react-query";
import { useCallback } from "react";
import type { Category } from "@/routes/(authenticated)/tasks/-categories/types";
import type { EditTaskInput } from "@/routes/(authenticated)/tasks/-tasks/queries";
import type { Task } from "@/routes/(authenticated)/tasks/-tasks/types";

interface UseTasksHandlersProps {
	createTaskMutation: UseMutationResult<
		void,
		Error,
		{ title: string; description: string | null }
	>;
	editTaskMutation: UseMutationResult<void, Error, EditTaskInput>;
	deleteTaskMutation: UseMutationResult<void, Error, { taskId: string }>;
}

export function useTasksHandlers({
	createTaskMutation,
	editTaskMutation,
	deleteTaskMutation,
}: UseTasksHandlersProps) {
	const handleCreateTask = useCallback(
		(title: string) => {
			if (title.trim().length < 2) return;
			createTaskMutation.mutate({ title: title.trim(), description: null });
		},
		[createTaskMutation],
	);

	const handleTaskSelect = useCallback(
		(task: Task, setSelectedTaskId: (id: string | null) => void) => {
			setSelectedTaskId(task.id);
		},
		[],
	);

	const handleEditTitle = useCallback(
		(taskId: string, title: string) => {
			editTaskMutation.mutate({
				taskId: taskId,
				editType: "title",
				newValue: title,
			});
		},
		[editTaskMutation],
	);

	const handleEditDescription = useCallback(
		(taskId: string, description: string) => {
			editTaskMutation.mutate({
				taskId: taskId,
				editType: "description",
				newValue: description || null,
			});
		},
		[editTaskMutation],
	);

	const handleEditCategory = useCallback(
		(taskId: string, category: Category | null) => {
			editTaskMutation.mutate({
				taskId: taskId,
				editType: "category",
				newValue: category,
			});
		},
		[editTaskMutation],
	);

	const handleEditCompleted = useCallback(
		(taskId: string, isCompleted: boolean) => {
			editTaskMutation.mutate({
				taskId: taskId,
				editType: "is_completed",
				newValue: isCompleted,
			});
		},
		[editTaskMutation],
	);

	const handleEditFlagged = useCallback(
		(taskId: string, isFlagged: boolean) => {
			editTaskMutation.mutate({
				taskId: taskId,
				editType: "is_flagged",
				newValue: isFlagged,
			});
		},
		[editTaskMutation],
	);

	const handleEditFocus = useCallback(
		(taskId: string, isFocus: boolean) => {
			editTaskMutation.mutate({
				taskId: taskId,
				editType: "is_focus",
				newValue: isFocus,
			});
		},
		[editTaskMutation],
	);

	const handleEditDueDate = useCallback(
		(taskId: string, dueDate: Date | undefined) => {
			editTaskMutation.mutate({
				taskId: taskId,
				editType: "due_date",
				newValue: dueDate || null,
			});
		},
		[editTaskMutation],
	);

	const handleTaskDelete = useCallback(
		(taskId: string) => {
			deleteTaskMutation.mutate({ taskId });
		},
		[deleteTaskMutation],
	);

	const handleTaskReorder = useCallback(
		(reorderedTasks: Task[], newIndex: number) => {
			const taskAbovePosition =
				newIndex > 0
					? reorderedTasks[newIndex - 1].orderIndex
					: Date.now() / 1000;
			const taskBelowPosition =
				newIndex < reorderedTasks.length - 1
					? reorderedTasks[newIndex + 1].orderIndex
					: -Date.now() / 1000;
			const newOrderIndex = (taskAbovePosition + taskBelowPosition) / 2;
			editTaskMutation.mutate({
				taskId: reorderedTasks[newIndex].id,
				editType: "order_index",
				newValue: newOrderIndex,
			});
		},
		[editTaskMutation],
	);

	const handleCloseEdit = useCallback(
		(setSelectedTaskId: (id: string | null) => void) => {
			setSelectedTaskId(null);
		},
		[],
	);

	return {
		handleCreateTask,
		handleTaskSelect,
		handleEditTitle,
		handleEditDescription,
		handleEditCategory,
		handleEditCompleted,
		handleEditFlagged,
		handleEditFocus,
		handleEditDueDate,
		handleTaskDelete,
		handleTaskReorder,
		handleCloseEdit,
	};
}
