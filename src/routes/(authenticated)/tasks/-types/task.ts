export type Task = {
	id: string;
	title: string;
	description?: string | null;
	isFlagged: boolean;
	dueDate?: Date | null;
	isCompleted: boolean;
	completedAt?: Date | null;
	orderIndex: number;
};
