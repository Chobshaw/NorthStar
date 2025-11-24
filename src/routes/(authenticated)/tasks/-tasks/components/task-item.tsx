import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Flag, GripVertical, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemMedia,
	ItemTitle,
} from "@/components/ui/item";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { Task } from "@/routes/(authenticated)/tasks/-tasks/types";

interface TaskItemProps {
	task: Task;
	onTaskSelect?: (task: Task) => void;
	onTaskComplete?: (taskId: string, isCompleted: boolean) => void;
	onTaskFlag?: (taskId: string, isFlagged: boolean) => void;
	onTaskDelete?: (taskId: string) => void;
	isSelected: boolean;
}

export function TaskItem({
	task,
	onTaskSelect,
	onTaskComplete,
	onTaskFlag,
	onTaskDelete,
	isSelected,
}: TaskItemProps) {
	const checkboxId = `task-checkbox-${task.id}`;

	const {
		attributes,
		listeners,
		setNodeRef,
		setActivatorNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({ id: task.id });

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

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

	const handleFlagToggle = (e: React.MouseEvent) => {
		e.stopPropagation();
		const newFlaggedState = !task.isFlagged;
		onTaskFlag?.(task.id, newFlaggedState);
	};

	const handleDelete = (e: React.MouseEvent) => {
		e.stopPropagation();
		onTaskDelete?.(task.id);
	};

	const formatDueDate = (date: Date | null | undefined) => {
		if (!date) return null;
		const dueDate = new Date(date);
		const today = new Date();
		today.setHours(0, 0, 0, 0);
		dueDate.setHours(0, 0, 0, 0);

		const diffTime = dueDate.getTime() - today.getTime();
		const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

		if (diffDays === 0) return "Today";
		if (diffDays === 1) return "Tomorrow";
		if (diffDays === -1) return "Yesterday";
		if (diffDays < -1) return `${Math.abs(diffDays)} days ago`;
		if (diffDays > 1 && diffDays <= 7) return `In ${diffDays} days`;

		return dueDate.toLocaleDateString("en-US", {
			month: "short",
			day: "numeric",
		});
	};

	return (
		<Item
			ref={setNodeRef}
			style={style}
			variant="outline"
			size="sm"
			className={cn(
				"cursor-pointer hover:bg-slate-50 py-2.5 w-full",
				isSelected && "border-green-400 bg-green-50 hover:bg-green-50",
				task.isFlagged && "bg-red-50/50 border-red-200 hover:bg-red-50/70",
				isDragging && "z-50",
			)}
			onClick={handleClick}
			onKeyDown={handleKeyDown}
			{...attributes}
		>
			{/* Checkbox */}
			<ItemMedia>
				<Checkbox
					id={checkboxId}
					checked={task.isCompleted}
					className="data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500 hover:bg-slate-100 hover:border-slate-400 transition-colors"
					onCheckedChange={handleCheckboxChange}
				/>
			</ItemMedia>

			{/* Task Content */}
			<ItemContent className="gap-0.5">
				<ItemTitle
					className={cn(
						"flex items-center gap-2",
						task.isCompleted && "line-through text-slate-500",
					)}
				>
					{/* Category Pill */}
					{task.category && (
						<span
							className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium shrink-0"
							style={{
								backgroundColor: `${task.category.color}20`,
								color: task.category.color,
								borderColor: `${task.category.color}40`,
								borderWidth: "1px",
							}}
						>
							{task.category.name}
						</span>
					)}
					<Label htmlFor={checkboxId} className="cursor-pointer font-medium">
						{task.title}
					</Label>
				</ItemTitle>
				{task.description && (
					<ItemDescription className="text-xs">
						{task.description}
					</ItemDescription>
				)}
				{task.dueDate && (
					<ItemDescription className="text-xs text-slate-500">
						{formatDueDate(task.dueDate)}
					</ItemDescription>
				)}
			</ItemContent>

			{/* Actions: Flag, Delete and Drag Handle */}
			<ItemActions>
				<Button
					variant="ghost"
					size="icon"
					className={cn(
						"h-8 w-8 transition-all hover:bg-transparent",
						task.isFlagged
							? "text-red-500 opacity-100"
							: "text-slate-400 opacity-0 group-hover/item:opacity-100 hover:text-red-400",
					)}
					onClick={handleFlagToggle}
				>
					<Flag className={cn("h-4 w-4", task.isFlagged && "fill-current")} />
				</Button>
				<Button
					variant="ghost"
					size="icon"
					className="h-8 w-8 opacity-0 group-hover/item:opacity-100 transition-opacity text-slate-400 hover:text-red-600 hover:bg-transparent"
					onClick={handleDelete}
				>
					<Trash className="h-4 w-4" />
				</Button>
				<button
					type="button"
					ref={setActivatorNodeRef}
					className="h-8 w-8 flex items-center justify-center opacity-0 group-hover/item:opacity-100 transition-opacity text-slate-400 hover:text-slate-600 cursor-grab active:cursor-grabbing touch-none -my-2"
					{...listeners}
				>
					<GripVertical className="h-4 w-4" />
				</button>
			</ItemActions>
		</Item>
	);
}
