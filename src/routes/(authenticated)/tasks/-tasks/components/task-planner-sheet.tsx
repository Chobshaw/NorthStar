// components/task-planner-sheet.tsx

import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from "@/components/ui/sheet";
import type { Task } from "@/routes/(authenticated)/tasks/-tasks/types";

interface TaskPlannerSheetProps {
	isOpen: boolean;
	onClose: () => void;
	backlogTasks: Task[];
	onToggleFocus: (taskId: string) => void;
}

export function TaskPlannerSheet({
	isOpen,
	onClose,
	backlogTasks,
	onToggleFocus,
}: TaskPlannerSheetProps) {
	return (
		<Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
			<SheetContent className="w-full sm:w-[400px] flex flex-col h-full">
				<SheetHeader className="mb-4">
					<SheetTitle>Plan My Day</SheetTitle>
					<SheetDescription>
						Select tasks from your backlog to work on today.
					</SheetDescription>
				</SheetHeader>

				<ScrollArea className="flex-1 -mx-6 px-6">
					<div className="space-y-4">
						{backlogTasks.length === 0 ? (
							<p className="text-sm text-muted-foreground text-center py-8">
								No backlog tasks found.
							</p>
						) : (
							backlogTasks.map((task) => (
								<div
									key={task.id}
									className="flex items-center justify-between p-3 border rounded-lg bg-card hover:bg-slate-50 transition-colors"
								>
									<div className="space-y-1">
										<p className="font-medium text-sm line-clamp-1">
											{task.title}
										</p>
										{task.category && (
											<span className="text-xs px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
												{task.category.name}
											</span>
										)}
									</div>
									<Button
										size="icon"
										variant="ghost"
										className="h-8 w-8 text-slate-400 hover:text-green-600"
										onClick={() => onToggleFocus(task.id)}
									>
										<PlusCircle className="h-5 w-5" />
									</Button>
								</div>
							))
						)}
					</div>
				</ScrollArea>
			</SheetContent>
		</Sheet>
	);
}
