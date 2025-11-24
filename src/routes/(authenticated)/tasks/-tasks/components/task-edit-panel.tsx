import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
} from "@/components/ui/sheet";
import type { Category } from "@/routes/(authenticated)/tasks/-categories/types";
import { TaskEditContent } from "@/routes/(authenticated)/tasks/-tasks/components/task-edit-content";
import type { Task } from "@/routes/(authenticated)/tasks/-tasks/types";

interface TaskEditPanelProps {
	task: Task | null;
	categories: Category[];
	onClose: () => void;
	onEditTitle?: (taskId: string, title: string) => void;
	onEditDescription?: (taskId: string, description: string) => void;
	onEditCategory?: (taskId: string, category: Category | null) => void;
	onEditDueDate?: (taskId: string, date: Date | undefined) => void;
	isMobile?: boolean;
	isTablet?: boolean;
}

export function TaskEditPanel({
	task,
	categories,
	onClose,
	onEditTitle,
	onEditDescription,
	onEditCategory,
	onEditDueDate,
	isMobile = false,
	isTablet = false,
}: TaskEditPanelProps) {
	if (!task) {
		return (
			<Card className="border-slate-200 shadow-sm h-full">
				<CardContent className="flex items-center justify-center h-full text-slate-400 text-sm">
					<div className="text-center">
						<p>Select a task to edit</p>
					</div>
				</CardContent>
			</Card>
		);
	}

	// Mobile: Sheet from bottom
	if (isMobile) {
		return (
			<Sheet open={true} onOpenChange={onClose}>
				<SheetContent side="bottom" className="h-[85vh] px-6">
					<SheetHeader>
						<SheetTitle>Edit Task</SheetTitle>
					</SheetHeader>
					<div className="mt-6">
						<TaskEditContent
							key={task.id}
							task={task}
							categories={categories}
							onEditTitle={onEditTitle}
							onEditDescription={onEditDescription}
							onEditCategory={onEditCategory}
							onEditDueDate={onEditDueDate}
						/>
					</div>
				</SheetContent>
			</Sheet>
		);
	}

	// Tablet: Sheet from right
	if (isTablet) {
		return (
			<Sheet open={true} onOpenChange={onClose}>
				<SheetContent side="right" className="w-[400px] sm:w-[540px] px-6">
					<SheetHeader>
						<SheetTitle>Edit Task</SheetTitle>
					</SheetHeader>
					<div className="mt-6">
						<TaskEditContent
							key={task.id}
							task={task}
							categories={categories}
							onEditTitle={onEditTitle}
							onEditDescription={onEditDescription}
							onEditCategory={onEditCategory}
							onEditDueDate={onEditDueDate}
						/>
					</div>
				</SheetContent>
			</Sheet>
		);
	}

	// Desktop: Fixed panel on right
	return (
		<Card className="border-slate-200 shadow-sm h-full">
			<CardHeader className="border-b border-slate-100 bg-slate-50/50">
				<div className="flex items-center justify-between">
					<CardTitle className="text-lg">Edit Task</CardTitle>
					<Button variant="ghost" size="icon" onClick={onClose}>
						<X className="h-4 w-4" />
					</Button>
				</div>
			</CardHeader>
			<CardContent className="pt-6">
				<TaskEditContent
					key={task.id}
					task={task}
					categories={categories}
					onEditTitle={onEditTitle}
					onEditDescription={onEditDescription}
					onEditCategory={onEditCategory}
					onEditDueDate={onEditDueDate}
				/>
			</CardContent>
		</Card>
	);
}
