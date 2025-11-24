import type { Category } from "@/routes/(authenticated)/tasks/-categories/types";

export type Task = {
	id: string;
	title: string;
	description: string | null;
	category: Category | null;
	isFlagged: boolean;
	dueDate: Date | null;
	isCompleted: boolean;
	completedAt: Date | null;
	orderIndex: number;
};
