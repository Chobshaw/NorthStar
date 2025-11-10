import { Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { Task } from "@/routes/(authenticated)/tasks/-types/task";

interface TaskItemProps {
	task: Task;
	onTaskSelect?: (task: Task) => void;
	onTaskComplete?: (taskId: string, isCompleted: boolean) => void;
	onTaskDelete?: (taskId: string) => void;
	isSelected: boolean;
}

export function TaskItem({
	task,
	onTaskSelect,
	onTaskComplete,
	onTaskDelete,
	isSelected,
}: TaskItemProps) {
	const checkboxId = `task-checkbox-${task.id}`;

	const handleClick = () => {
		onTaskSelect?.(task);
	};

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === "Enter" || e.key === " ") {
			e.preventDefault();
			onTaskSelect?.(task);
		}
	};

	const handleCheckboxChange = (checked: boolean) => {
		// Trigger completion toggle
		onTaskComplete?.(task.id, checked);
	};

	const handleDelete = (e: React.MouseEvent) => {
		e.stopPropagation();
		onTaskDelete?.(task.id);
	};
	return (
		// biome-ignore lint/a11y/useSemanticElements: Need div to avoid nested button/checkbox
		<div
			role="button"
			tabIndex={0}
			className={cn(
				"group flex items-start gap-3 p-3 rounded-lg border transition-colors w-full text-left bg-transparent hover:bg-slate-50 cursor-pointer",
				isSelected
					? "border-green-400 bg-green-50 hover:bg-green-50"
					: "border-slate-200 hover:border-green-300",
			)}
			onClick={handleClick}
			onKeyDown={handleKeyDown}
		>
			{/* Checkbox */}
			<Checkbox
				id={checkboxId}
				checked={task.isCompleted}
				className="mt-0.5 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500 hover:bg-slate-100 hover:border-slate-400 transition-colors"
				onCheckedChange={handleCheckboxChange}
			/>

			{/* Task Content */}
			<div className="flex-1 min-w-0 text-left">
				<Label
					htmlFor={checkboxId}
					className={cn(
						"text-sm font-medium cursor-pointer pointer-events-none",
						task.isCompleted ? "line-through text-slate-500" : "text-slate-900",
					)}
				>
					{task.title}
				</Label>
				{task.description && (
					<p className="text-sm text-slate-500 mt-1 pointer-events-none">
						{task.description}
					</p>
				)}
			</div>

			{/* Delete Button */}
			<Button
				variant="ghost"
				size="icon-sm"
				className="size-4 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-red-600"
				onClick={handleDelete}
			>
				<Trash className="size-4" />
			</Button>
		</div>
	);
}
