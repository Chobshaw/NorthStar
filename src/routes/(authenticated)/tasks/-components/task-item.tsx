import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash } from "lucide-react";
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

	const handleDelete = (e: React.MouseEvent) => {
		e.stopPropagation();
		onTaskDelete?.(task.id);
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
					className={cn(task.isCompleted && "line-through text-slate-500")}
				>
					<Label htmlFor={checkboxId} className="cursor-pointer font-medium">
						{task.title}
					</Label>
				</ItemTitle>
				{task.description && (
					<ItemDescription className="text-xs">
						{task.description}
					</ItemDescription>
				)}
			</ItemContent>

			{/* Actions: Delete and Drag Handle */}
			<ItemActions>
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
