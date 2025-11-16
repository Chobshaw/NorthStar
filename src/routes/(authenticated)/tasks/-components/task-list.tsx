import { SortableList } from "@/components/sortable-list";
import { ItemGroup } from "@/components/ui/item";
import { TaskItem } from "@/routes/(authenticated)/tasks/-components/task-item";
import type { Task } from "@/routes/(authenticated)/tasks/-types/task";

interface TaskListProps {
	tasks: Array<Task>;
	onTaskSelect?: (task: Task) => void;
	onTaskComplete?: (taskId: string, isCompleted: boolean) => void;
	onTaskDelete?: (taskId: string) => void;
	onTaskReorder?: (tasks: Task[], newIndex: number) => void;
	selectedTaskId?: string | null;
}

export function TaskList({
	tasks,
	onTaskSelect,
	onTaskComplete,
	onTaskDelete,
	onTaskReorder,
	selectedTaskId,
}: TaskListProps) {
	console.log("Rendering TaskList with tasks:", tasks);
	return (
		<SortableList
			items={tasks}
			onReorder={(reorderedTasks, newIndex) =>
				onTaskReorder?.(reorderedTasks, newIndex)
			}
			getItemId={(task) => task.id}
		>
			<ItemGroup className="gap-2">
				{tasks.map((task) => (
					<TaskItem
						key={task.id}
						task={task}
						onTaskSelect={onTaskSelect}
						onTaskComplete={onTaskComplete}
						onTaskDelete={onTaskDelete}
						isSelected={selectedTaskId === task.id}
					/>
				))}
			</ItemGroup>
		</SortableList>
	);
}
