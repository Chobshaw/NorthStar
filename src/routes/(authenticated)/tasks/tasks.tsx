import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Flag, List, MoreVertical, Plus, Sun } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { EditableDropdownMenu } from "@/components/editable-dropdown-menu";
import { ModuleHeader } from "@/components/module-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useScreenSize } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import {
	getCategoriesQueryOptions,
	useCreateCategory,
} from "@/routes/(authenticated)/tasks/-categories/functions";
import type { Category } from "@/routes/(authenticated)/tasks/-categories/types";
import { AddItemInput } from "@/routes/(authenticated)/tasks/-common/components/add-item-input";
import { StatsCardGrid } from "@/routes/(authenticated)/tasks/-common/components/stats-card-grid";
import { ViewSelector } from "@/routes/(authenticated)/tasks/-common/components/view-selector";
import { TaskEditPanel } from "@/routes/(authenticated)/tasks/-tasks/components/task-edit-panel";
import { TaskList } from "@/routes/(authenticated)/tasks/-tasks/components/task-list";
import { useTasksHandlers } from "@/routes/(authenticated)/tasks/-tasks/hooks";
import {
	getTasksQueryOptions,
	useCreateTask,
	useDeleteTask,
	useEditTask,
} from "@/routes/(authenticated)/tasks/-tasks/queries";
import type { Task } from "@/routes/(authenticated)/tasks/-tasks/types";
import { TaskPlannerSheet } from "./-tasks/components/task-planner-sheet";

const CategorySchema = z.object({
	id: z.uuid(),
	name: z.string(),
	color: z.string(),
});

const TasksSearchSchema = z.object({
	view: z.enum(["today", "all"]).optional().default("all"),
	category: CategorySchema.optional(),
	flagged: z.boolean().optional(),
});

export const Route = createFileRoute("/(authenticated)/tasks/tasks")({
	component: UnifiedTasksPage,
	validateSearch: TasksSearchSchema,
	loaderDeps: ({ search: { view, category, flagged } }) => ({
		view,
		category,
		flagged,
	}),
	loader: async ({ context, deps: { view, category, flagged } }) => {
		Promise.all([
			context.queryClient.ensureQueryData(
				getTasksQueryOptions({
					categoryId: category?.id,
					isFlagged: flagged,
					isInToday: view === "today",
				}),
			),
			context.queryClient.ensureQueryData(
				getTasksQueryOptions({
					categoryId: category?.id,
					isCompleted: false,
					isFlagged: flagged,
					isInBacklog: true,
				}),
			),
			context.queryClient.ensureQueryData(getCategoriesQueryOptions()),
		]);
	},
});

function UnifiedTasksPage() {
	const navigate = useNavigate({ from: Route.fullPath });
	const search = Route.useSearch();
	const getTasksQuery = useSuspenseQuery(
		getTasksQueryOptions({
			categoryId: search.category?.id,
			isFlagged: search.flagged,
			isInToday: search.view === "today",
		}),
	);
	const tasks = getTasksQuery.data;
	const getBacklogTasksQuery = useSuspenseQuery(
		getTasksQueryOptions({
			categoryId: search.category?.id,
			isFlagged: search.flagged,
			isInBacklog: true,
		}),
	);
	const backlogTasks = getBacklogTasksQuery.data;
	const createTaskMutation = useCreateTask({
		category: search.category ?? null,
	});
	const editTaskMutation = useEditTask();
	const deleteTaskMutation = useDeleteTask();

	const getCategoriesQuery = useSuspenseQuery(getCategoriesQueryOptions());
	const categories = getCategoriesQuery.data;
	const selectedCategory =
		categories.find((cat) => cat.id === search.category?.id) ?? null;
	const createCategoryMutation = useCreateCategory();

	const { isMobile, isTablet } = useScreenSize();

	const [newTask, setNewTask] = useState("");
	const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
	const [isPlannerOpen, setIsPlannerOpen] = useState(false);

	const {
		handleCreateTask: handleCreateTaskBase,
		handleTaskSelect: handleTaskSelectBase,
		handleEditTitle,
		handleEditDescription,
		handleEditCategory,
		handleEditCompleted,
		handleEditFlagged,
		handleEditFocus,
		handleEditDueDate,
		handleTaskDelete,
		handleTaskReorder,
		handleCloseEdit: handleCloseEditBase,
	} = useTasksHandlers({
		createTaskMutation,
		editTaskMutation,
		deleteTaskMutation,
	});

	const selectedTask = selectedTaskId
		? (tasks.find((task) => task.id === selectedTaskId) ?? null)
		: null;

	const handleCreateTask = () => {
		handleCreateTaskBase(newTask);
		setNewTask("");
	};

	const handleTaskSelect = (task: Task) => {
		handleTaskSelectBase(task, setSelectedTaskId);
	};

	const handleCloseEdit = () => {
		handleCloseEditBase(setSelectedTaskId);
	};

	const handleViewChange = (view: "today" | "all") => {
		navigate({
			search: { ...search, view },
		});
	};

	const handleCategorySelect = (category: Category | null) => {
		navigate({
			search: { ...search, category: category ?? undefined },
		});
	};

	const handleFlaggedToggle = () => {
		navigate({
			search: { ...search, flagged: search.flagged ? undefined : true },
		});
	};

	const handleCreateCategory = (name: string) => {
		createCategoryMutation.mutate({
			name,
			color: "blue",
		});
	};

	const getViewTitle = () => {
		if (search.category) {
			return search.category.name;
		}
		return search.view === "today" ? "Today" : "All Tasks";
	};

	const handleAddToToday = (taskId: string) => {
		handleEditFocus(taskId, true);
	};

	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={List}
					title="Tasks"
					description="View and manage your tasks"
					buttonText="New Task"
					buttonIcon={Plus}
					themeColor="green"
				/>

				{/* View Selector & Filters */}
				<div className="mb-6 flex flex-wrap items-center gap-3">
					{/* View Pills */}
					<div className="flex items-center gap-2">
						<ViewSelector
							views={[
								{ value: "today", label: "Today" },
								{ value: "all", label: "All" },
							]}
							currentView={search.view}
							onViewChange={handleViewChange}
							themeColor="green"
						/>

						{/* Category Dropdown */}
						<EditableDropdownMenu
							items={categories}
							selectedItem={selectedCategory}
							onSelectItem={handleCategorySelect}
							placeholder="By Category"
							activeClassName="bg-green-500 hover:bg-green-600"
							onCreateItem={handleCreateCategory}
							allItemsLabel="All Categories"
							createItemLabel="Create Category"
							createPlaceholder="Category name..."
						/>
					</div>

					{/* Quick Filters */}
					<div className="flex items-center gap-2 ml-auto">
						<Button
							variant={search.flagged ? "default" : "outline"}
							size="sm"
							onClick={handleFlaggedToggle}
							className={cn(
								search.flagged && "bg-orange-500 hover:bg-orange-600",
							)}
						>
							<Flag className="h-4 w-4" />
						</Button>
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button variant="outline" size="sm">
									<MoreVertical className="h-4 w-4" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="end">
								<DropdownMenuItem disabled>
									More filters (coming soon)
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
				</div>

				{/* Context-aware Stats Cards */}
				<StatsCardGrid
					tasks={tasks}
					view={search.view}
					category={search.category?.name}
				/>

				{/* Two Column Layout: Tasks List + Edit Panel */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Tasks List - Takes 2 columns on large screens */}
					<div className="lg:col-span-2">
						<Card className="border-slate-200 shadow-sm">
							<CardHeader className="border-b border-slate-100 bg-slate-50/50">
								<div className="flex items-center justify-between">
									<div className="flex items-center gap-4">
										<CardTitle className="text-xl">{getViewTitle()}</CardTitle>

										{/* Show Plan Button ONLY on Today View */}
										{search.view === "today" && (
											<Button
												variant="outline"
												size="sm"
												className="h-7 text-xs bg-white text-orange-600 border-orange-200 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-300 transition-colors"
												onClick={() => setIsPlannerOpen(true)}
											>
												<Sun className="mr-1.5 h-3.5 w-3.5" />
												Plan my day
											</Button>
										)}
									</div>
									<span className="text-sm text-slate-500">
										{tasks.reduce(
											(acc, task) => acc + (task.isCompleted ? 1 : 0),
											0,
										)}{" "}
										completed of {tasks.length}{" "}
										{tasks.length === 1 ? "task" : "tasks"}
									</span>
								</div>
							</CardHeader>
							<CardContent className="pt-6">
								{/* Add Task Input */}
								<div className="mb-6">
									<AddItemInput
										placeholder="Add a new task..."
										value={newTask}
										onChange={setNewTask}
										onSubmit={handleCreateTask}
										submitLabel="Add"
										isLoading={createTaskMutation.isPending}
										minLength={2}
										themeColor="green"
									/>
								</div>

								{/* Task List or Empty State */}
								{tasks.length === 0 ? (
									<div className="text-center py-12 text-slate-500">
										<List className="w-16 h-16 mx-auto mb-4 text-slate-300" />
										<h3 className="text-lg font-medium mb-2">No tasks found</h3>
										<p className="text-sm">
											Create your first task to get started
										</p>
									</div>
								) : (
									<TaskList
										tasks={tasks}
										onTaskSelect={handleTaskSelect}
										onTaskComplete={handleEditCompleted}
										onTaskFlag={handleEditFlagged}
										onTaskDelete={handleTaskDelete}
										onTaskReorder={handleTaskReorder}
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
							categories={categories}
							onClose={handleCloseEdit}
							onEditTitle={handleEditTitle}
							onEditDescription={handleEditDescription}
							onEditCategory={handleEditCategory}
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
						categories={categories}
						onClose={handleCloseEdit}
						onEditTitle={handleEditTitle}
						onEditDescription={handleEditDescription}
						onEditCategory={handleEditCategory}
						onEditDueDate={handleEditDueDate}
						isMobile={isMobile}
						isTablet={isTablet}
					/>
				)}

				<TaskPlannerSheet
					isOpen={isPlannerOpen}
					onClose={() => setIsPlannerOpen(false)}
					backlogTasks={backlogTasks}
					onToggleFocus={handleAddToToday}
				/>
			</div>
		</div>
	);
}
