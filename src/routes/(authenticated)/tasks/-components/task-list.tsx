import { TaskItem } from "@/routes/(authenticated)/tasks/-components/task-item";
import type { Task } from "@/routes/(authenticated)/tasks/-types/task";

interface TaskListProps {
	tasks: Array<Task>;
	onTaskSelect?: (task: Task) => void;
	onTaskComplete?: (taskId: string, isCompleted: boolean) => void;
	onTaskDelete?: (taskId: string) => void;
	selectedTaskId?: string | null;
}

export function TaskList({
	tasks,
	onTaskSelect,
	onTaskComplete,
	onTaskDelete,
	selectedTaskId,
}: TaskListProps) {
	return (
		<div className="space-y-2">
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
		</div>
	);
}
