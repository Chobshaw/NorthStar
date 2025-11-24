import { CalendarIcon } from "lucide-react";
import { useId } from "react";
import { EditableDropdownMenu } from "@/components/editable-dropdown-menu";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { Category } from "@/routes/(authenticated)/tasks/-categories/types";
import type { Task } from "@/routes/(authenticated)/tasks/-tasks/types";

interface TaskEditContentProps {
	task: Task;
	categories: Category[];
	onEditTitle?: (taskId: string, title: string) => void;
	onEditDescription?: (taskId: string, description: string) => void;
	onEditCategory?: (taskId: string, category: Category | null) => void;
	onEditDueDate?: (taskId: string, date: Date | undefined) => void;
}

export function TaskEditContent({
	task,
	categories,
	onEditTitle,
	onEditDescription,
	onEditCategory,
	onEditDueDate,
}: TaskEditContentProps) {
	const titleId = useId();
	const descriptionId = useId();

	const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newTitle = e.target.value;
		if (newTitle.trim().length >= 2) {
			onEditTitle?.(task.id, newTitle);
		}
	};

	const handleDescriptionChange = (
		e: React.ChangeEvent<HTMLTextAreaElement>,
	) => {
		onEditDescription?.(task.id, e.target.value);
	};

	const handleCategoryChange = (category: Category | null) => {
		onEditCategory?.(task.id, category);
	};

	const handleDueDateChange = (date: Date | undefined) => {
		onEditDueDate?.(task.id, date);
	};

	return (
		<div className="space-y-6">
			{/* Title */}
			<div className="space-y-2">
				<Label htmlFor={titleId}>Title</Label>
				<Input
					id={titleId}
					defaultValue={task.title}
					className="text-lg font-medium"
					placeholder="Task title"
					onChange={handleTitleChange}
				/>
			</div>

			{/* Description */}
			<div className="space-y-2">
				<Label htmlFor={descriptionId}>Description</Label>
				<Textarea
					id={descriptionId}
					defaultValue={task.description || ""}
					placeholder="Add a description..."
					className="min-h-[120px] resize-none"
					onChange={handleDescriptionChange}
				/>
			</div>

			{/* Metadata Row: Category & Due Date */}
			<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
				{/* Category Selector */}
				<div className="space-y-2 flex flex-col">
					<Label>Category</Label>
					<EditableDropdownMenu
						items={categories}
						selectedItem={task.category || null}
						onSelectItem={handleCategoryChange}
						placeholder="Select Category"
						allItemsLabel="No Category"
					/>
				</div>

				{/* Due Date */}
				<div className="space-y-2 flex flex-col">
					<Label>Due Date</Label>
					<Popover>
						<PopoverTrigger asChild>
							<Button
								variant="outline"
								className={cn(
									"w-full justify-start text-left font-normal",
									!task.dueDate && "text-muted-foreground",
								)}
							>
								<CalendarIcon className="mr-2 h-4 w-4" />
								{task.dueDate ? (
									task.dueDate.toLocaleDateString()
								) : (
									<span>Pick a date</span>
								)}
							</Button>
						</PopoverTrigger>
						<PopoverContent className="w-auto p-0" align="start">
							<Calendar
								mode="single"
								selected={task.dueDate || undefined}
								onSelect={handleDueDateChange}
								autoFocus
							/>
						</PopoverContent>
					</Popover>
				</div>
			</div>
		</div>
	);
}
