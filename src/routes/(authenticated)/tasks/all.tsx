import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { List, Plus } from "lucide-react";
import { useState } from "react";
import { ModuleHeader } from "@/components/module-header";
import { SearchFilterBar } from "@/components/search-filter-bar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useScreenSize } from "@/hooks/use-mobile";
import { TaskEditPanel } from "@/routes/(authenticated)/tasks/-tasks/components/task-edit-panel";
import { TaskList } from "@/routes/(authenticated)/tasks/-tasks/components/task-list";
import { useCreateTask } from "@/routes/(authenticated)/tasks/-tasks/functions";
import {
	getTasksQueryOptions,
	useDeleteTask,
	useEditTask,
} from "./-tasks/queries";
import type { Task } from "./-tasks/types";

export const Route = createFileRoute("/(authenticated)/tasks/all")({
	component: AllTasksPage,
	loader: async ({ context }) => {
		await context.queryClient.ensureQueryData(getTasksQueryOptions());
	},
});

function AllTasksPage() {
	const getTasksQuery = useSuspenseQuery(getTasksQueryOptions());
	const createTaskMutation = useCreateTask();
	const editTaskMutation = useEditTask();
	const deleteTaskMutation = useDeleteTask();
	const { isMobile, isTablet } = useScreenSize();

	const [newTask, setNewTask] = useState("");
	const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

	// Get live task data from query cache instead of stale state
	const selectedTask = selectedTaskId
		? (getTasksQuery.data.find((task) => task.id === selectedTaskId) ?? null)
		: null;

	const handleCreateTask = () => {
		if (newTask.trim().length < 2) return;
		createTaskMutation.mutate({ title: newTask.trim(), description: null });
		setNewTask("");
	};

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === "Enter") {
			handleCreateTask();
		}
	};

	const handleTaskSelect = (task: Task) => {
		setSelectedTaskId(task.id);
	};

	const handleEditTitle = (taskId: string, title: string) => {
		editTaskMutation.mutate({
			taskId: taskId,
			editType: "title",
			newValue: title,
		});
	};

	const handleEditDescription = (taskId: string, description: string) => {
		editTaskMutation.mutate({
			taskId: taskId,
			editType: "description",
			newValue: description || null,
		});
	};

	const handleEditCompleted = (taskId: string, isCompleted: boolean) => {
		editTaskMutation.mutate({
			taskId: taskId,
			editType: "is_completed",
			newValue: isCompleted,
		});
	};

	const handleEditDueDate = (taskId: string, dueDate: Date | undefined) => {
		editTaskMutation.mutate({
			taskId: taskId,
			editType: "due_date",
			newValue: dueDate || null,
		});
	};

	const handleTaskDelete = (taskId: string) => {
		deleteTaskMutation.mutate({ taskId });
	};

	const handleTaskFlag = (taskId: string, isFlagged: boolean) => {
		console.log(`Task ${taskId} flag toggled to: ${isFlagged}`);
		// TODO: Implement backend logic for flagging tasks
	};

	const handleCloseEdit = () => {
		setSelectedTaskId(null);
	};
	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={List}
					title="All Tasks"
					description="View and manage all your tasks in one place"
					buttonText="New Task"
					buttonIcon={Plus}
					themeColor="green"
				/>

				{/* Search and Filter Bar */}
				<SearchFilterBar placeholder="Search tasks..." themeColor="green" />

				{/* Two Column Layout: Tasks List + Edit Panel */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Tasks List - Takes 2 columns on large screens */}
					<div className="lg:col-span-2">
						<Card className="border-slate-200 shadow-sm">
							<CardHeader className="border-b border-slate-100 bg-slate-50/50">
								<div className="flex items-center justify-between">
									<CardTitle className="text-xl">All Tasks</CardTitle>
									<span className="text-sm text-slate-500">
										{getTasksQuery.data.reduce(
											(acc, task) => acc + (task.isCompleted ? 1 : 0),
											0,
										)}
										{" completed of "}
										{getTasksQuery.data.length}{" "}
										{getTasksQuery.data.length === 1 ? "task" : "tasks"}
									</span>
								</div>
							</CardHeader>
							<CardContent className="pt-6">
								{/* Add Task Input */}
								<div className="flex gap-2 mb-6 p-4 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
									<Input
										type="text"
										placeholder="Add a new task..."
										className="flex-1 bg-white"
										value={newTask}
										onChange={(e) => setNewTask(e.target.value)}
										onKeyDown={handleKeyDown}
										disabled={createTaskMutation.isPending}
									/>
									<Button
										className="bg-green-500 hover:bg-green-600"
										onClick={handleCreateTask}
										disabled={
											createTaskMutation.isPending || newTask.trim().length < 2
										}
									>
										<Plus className="w-4 h-4 mr-2" />
										Add
									</Button>
								</div>

								{/* Task List or Empty State */}
								{getTasksQuery.data.length === 0 ? (
									<div className="text-center py-12 text-slate-500">
										<List className="w-16 h-16 mx-auto mb-4 text-slate-300" />
										<h3 className="text-lg font-medium mb-2">No tasks yet</h3>
										<p className="text-sm">
											Create your first task to get started with task management
										</p>
									</div>
								) : (
									<TaskList
										tasks={getTasksQuery.data}
										onTaskSelect={handleTaskSelect}
										onTaskComplete={handleEditCompleted}
										onTaskDelete={handleTaskDelete}
										onTaskFlag={handleTaskFlag}
										selectedTaskId={selectedTask?.id}
									/>
								)}
							</CardContent>
						</Card>
					</div>

					{/* Edit Panel - Takes 1 column on large screens, hidden on smaller screens */}
					<div className="hidden lg:block">
						<TaskEditPanel
							task={selectedTask}
							onClose={handleCloseEdit}
							onEditTitle={handleEditTitle}
							onEditDescription={handleEditDescription}
							onEditDueDate={handleEditDueDate}
							isMobile={false}
							isTablet={false}
						/>
					</div>
				</div>

				{/* Mobile/Tablet Sheet */}
				{(isMobile || isTablet) && selectedTask && (
					<TaskEditPanel
						task={selectedTask}
						onClose={handleCloseEdit}
						onEditTitle={handleEditTitle}
						onEditDescription={handleEditDescription}
						onEditDueDate={handleEditDueDate}
						isMobile={isMobile}
						isTablet={isTablet}
					/>
				)}
			</div>
		</div>
	);
}
