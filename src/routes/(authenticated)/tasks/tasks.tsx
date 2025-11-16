import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
	AlertCircle,
	CheckCircle2,
	ChevronDown,
	Clock,
	Flag,
	List,
	MoreVertical,
	Percent,
	Plus,
} from "lucide-react";
import { useCallback, useState } from "react";
import { z } from "zod";
import { ModuleHeader } from "@/components/module-header";
import { StatsCard } from "@/components/stats-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useScreenSize } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { TaskEditPanel } from "@/routes/(authenticated)/tasks/-components/task-edit-panel";
import { TaskList } from "@/routes/(authenticated)/tasks/-components/task-list";
import {
	getTasksQueryOptions,
	useCreateTask,
	useDeleteTask,
	useEditTask,
} from "@/routes/(authenticated)/tasks/-functions/tasks";
import type { Task } from "@/routes/(authenticated)/tasks/-types/task";

const TasksSearchSchema = z.object({
	view: z.enum(["today", "all"]).optional().default("all"),
	category: z.string().optional(),
	flagged: z.boolean().optional(),
});

export const Route = createFileRoute("/(authenticated)/tasks/tasks")({
	component: UnifiedTasksPage,
	validateSearch: TasksSearchSchema,
	loader: async ({ context }) => {
		await context.queryClient.ensureQueryData(getTasksQueryOptions());
	},
});

function UnifiedTasksPage() {
	const navigate = useNavigate({ from: Route.fullPath });
	const search = Route.useSearch();
	const getTasksQuery = useSuspenseQuery(getTasksQueryOptions());
	const tasks = getTasksQuery.data;
	const createTaskMutation = useCreateTask();
	const editTaskMutation = useEditTask();
	const deleteTaskMutation = useDeleteTask();
	const { isMobile, isTablet } = useScreenSize();

	const [newTask, setNewTask] = useState("");
	const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
	const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

	// Get live task data from query cache
	const selectedTask = selectedTaskId
		? (tasks.find((task) => task.id === selectedTaskId) ?? null)
		: null;

	// Calculate placeholder stats
	const stats = {
		all: {
			active: getTasksQuery.data.filter((t) => !t.isCompleted).length,
			overdue: getTasksQuery.data.filter((t) => {
				if (!t.dueDate || t.isCompleted) return false;
				const today = new Date();
				today.setHours(0, 0, 0, 0);
				return new Date(t.dueDate).getTime() < today.getTime();
			}).length,
			// Placeholder for weekly completion rate
			weeklyCompletionRate: 73,
		},
		today: {
			// TODO: Calculate from filtered results when backend filtering is implemented
			completed: 3,
			total: 8,
			remaining: 5,
		},
		category: {
			// TODO: Calculate from filtered results when backend filtering is implemented
			total: 15,
			dueToday: 3,
			overdue: 2,
		},
	};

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

	const handleTaskSelect = useCallback((task: Task) => {
		setSelectedTaskId(task.id);
	}, []);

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

	const handleEditDueDate = (taskId: string, dueDate: Date | undefined) => {
		editTaskMutation.mutate({
			taskId: taskId,
			editType: "due_date",
			newValue: dueDate || null,
		});
	};

	const handleTaskDelete = useCallback(
		(taskId: string) => {
			deleteTaskMutation.mutate({ taskId });
		},
		[deleteTaskMutation],
	);

	const handleCloseEdit = () => {
		setSelectedTaskId(null);
	};

	const handleViewChange = (view: "today" | "all") => {
		navigate({
			search: { ...search, view },
		});
	};

	const handleCategorySelect = (category: string | undefined) => {
		navigate({
			search: { ...search, category },
		});
		setIsCategoryDropdownOpen(false);
	};

	const handleFlaggedToggle = () => {
		navigate({
			search: { ...search, flagged: search.flagged ? undefined : true },
		});
	};

	const handleCreateCategory = () => {
		console.log("TODO: Open category creation modal");
		setIsCategoryDropdownOpen(false);
	};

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

	// Get current view title
	const getViewTitle = () => {
		if (search.category) {
			return search.category; // Will use actual category name when implemented
		}
		return search.view === "today" ? "Today" : "All Tasks";
	};

	// Get stats cards based on current view
	const getStatsCards = () => {
		if (search.view === "today") {
			return [
				<StatsCard
					key="completed"
					icon={CheckCircle2}
					value={`${stats.today.completed}/${stats.today.total}`}
					label="Completed Today"
					themeColor="green"
				/>,
				<StatsCard
					key="remaining"
					icon={Clock}
					value={stats.today.remaining}
					label="Remaining"
					themeColor="orange"
				/>,
			];
		}
		if (search.category) {
			return [
				<StatsCard
					key="total"
					icon={List}
					value={stats.category.total}
					label={`${search.category} Tasks`}
					themeColor="green"
				/>,
				<StatsCard
					key="due-today"
					icon={Clock}
					value={stats.category.dueToday}
					label="Due Today"
					themeColor="orange"
				/>,
				<StatsCard
					key="overdue"
					icon={AlertCircle}
					value={stats.category.overdue}
					label="Overdue"
					themeColor="red"
				/>,
			];
		}
		return [
			<StatsCard
				key="active"
				icon={List}
				value={stats.all.active}
				label="Active Tasks"
				themeColor="green"
			/>,
			<StatsCard
				key="overdue"
				icon={AlertCircle}
				value={stats.all.overdue}
				label="Overdue"
				themeColor="red"
			/>,
			<StatsCard
				key="completion"
				icon={Percent}
				value={`${stats.all.weeklyCompletionRate}%`}
				label="Weekly Completion"
				themeColor="blue"
			/>,
		];
	};

	// Placeholder categories for demo
	const mockCategories = ["Work", "Personal", "Health", "Finance"];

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
						<Button
							variant={search.view === "today" ? "default" : "outline"}
							size="sm"
							onClick={() => handleViewChange("today")}
							className={cn(
								search.view === "today" && "bg-green-500 hover:bg-green-600",
							)}
						>
							Today
						</Button>
						<Button
							variant={search.view === "all" ? "default" : "outline"}
							size="sm"
							onClick={() => handleViewChange("all")}
							className={cn(
								search.view === "all" && "bg-green-500 hover:bg-green-600",
							)}
						>
							All
						</Button>

						{/* Category Dropdown */}
						<DropdownMenu
							open={isCategoryDropdownOpen}
							onOpenChange={setIsCategoryDropdownOpen}
						>
							<DropdownMenuTrigger asChild>
								<Button
									variant={search.category ? "default" : "outline"}
									size="sm"
									className={cn(
										search.category && "bg-green-500 hover:bg-green-600",
									)}
								>
									{search.category || "By Category"}
									<ChevronDown className="ml-1 h-4 w-4" />
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent align="start">
								<DropdownMenuItem
									onSelect={() => handleCategorySelect(undefined)}
								>
									All Categories
								</DropdownMenuItem>
								<DropdownMenuSeparator />
								{mockCategories.map((category) => (
									<DropdownMenuItem
										key={category}
										onSelect={() => handleCategorySelect(category)}
									>
										{category}
									</DropdownMenuItem>
								))}
								<DropdownMenuSeparator />
								<DropdownMenuItem onSelect={handleCreateCategory}>
									<Plus className="mr-2 h-4 w-4" />
									Create Category
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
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
				<div className="mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					{getStatsCards()}
				</div>

				{/* Two Column Layout: Tasks List + Edit Panel */}
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Tasks List - Takes 2 columns on large screens */}
					<div className="lg:col-span-2">
						<Card className="border-slate-200 shadow-sm">
							<CardHeader className="border-b border-slate-100 bg-slate-50/50">
								<div className="flex items-center justify-between">
									<CardTitle className="text-xl">{getViewTitle()}</CardTitle>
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
