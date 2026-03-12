import { createServerFn } from "@tanstack/react-start";
import { and, desc, eq, gt, isNotNull, isNull, lte, or } from "drizzle-orm";
import { z } from "zod";
import { getUserId } from "@/functions/users";
import { getDatabase } from "@/lib/db";
import { category, task } from "@/lib/db/schema";

const GetTasksSchema = z.object({
	categoryId: z.uuid().optional(),
	isCompleted: z.boolean().optional(),
	isFlagged: z.boolean().optional(),
	isInToday: z.boolean().optional(),
	isInBacklog: z.boolean().optional(),
});

export const getTasks = createServerFn({ method: "GET" })
	.inputValidator(GetTasksSchema)
	.handler(async ({ data }) => {
		const { userId } = await getUserId();
		const db = getDatabase();
		return db
			.select({
				id: task.id,
				title: task.title,
				description: task.description,
				category: {
					id: category.id,
					name: category.name,
					color: category.color,
				},
				isFlagged: task.isFlagged,
				dueDate: task.dueDate,
				isCompleted: isNotNull(task.completedAt).mapWith(Boolean),
				completedAt: task.completedAt,
				orderIndex: task.orderIndex,
			})
			.from(task)
			.leftJoin(category, eq(category.id, task.categoryId))
			.where(
				and(
					eq(task.userId, userId),
					data.categoryId ? eq(task.categoryId, data.categoryId) : undefined,
					data.isCompleted !== undefined
						? data.isCompleted
							? isNotNull(task.completedAt)
							: isNull(task.completedAt)
						: undefined,
					data.isFlagged !== undefined
						? eq(task.isFlagged, data.isFlagged)
						: undefined,
					data.isInToday
						? or(
								task.isFocus,
								and(isNotNull(task.dueDate), lte(task.dueDate, new Date())),
							)
						: undefined,
					data.isInBacklog
						? and(
								eq(task.isFocus, false),
								or(isNull(task.dueDate), gt(task.dueDate, new Date())),
							)
						: undefined,
				),
			)
			.orderBy(desc(task.orderIndex), desc(task.createdAt));
	});

export const CreateTaskRequestSchema = z.object({
	title: z.string().min(2).max(100),
	description: z.string().max(500).nullable(),
	categoryId: z.uuid().nullable(),
});

export const createTask = createServerFn({ method: "POST" })
	.inputValidator(CreateTaskRequestSchema)
	.handler(async ({ data }) => {
		const { userId } = await getUserId();
		const db = getDatabase();
		await db.insert(task).values({
			userId: userId,
			title: data.title,
			description: data.description,
			categoryId: data.categoryId,
		});
	});

export const EditTaskCompletedSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("is_completed"),
	newValue: z.boolean(),
});

export const EditTaskTitleSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("title"),
	newValue: z.string().min(2).max(100),
});

export const EditTaskDescriptionSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("description"),
	newValue: z.string().max(500).nullable(),
});

export const EditTaskCategorySchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("category"),
	newValue: z.uuid().nullable(),
});

export const EditTaskIsFlaggedSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("is_flagged"),
	newValue: z.boolean(),
});

export const EditTaskIsFocusSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("is_focus"),
	newValue: z.boolean(),
});

export const EditTaskDueDateSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("due_date"),
	newValue: z.date().nullable(),
});

export const EditTaskOrderSchema = z.object({
	taskId: z.uuid(),
	editType: z.literal("order_index"),
	newValue: z.number(),
});

export const EditTaskRequestSchema = z.discriminatedUnion("editType", [
	EditTaskCompletedSchema,
	EditTaskTitleSchema,
	EditTaskDescriptionSchema,
	EditTaskCategorySchema,
	EditTaskIsFlaggedSchema,
	EditTaskIsFocusSchema,
	EditTaskDueDateSchema,
	EditTaskOrderSchema,
]);

export const editTask = createServerFn({ method: "POST" })
	.inputValidator(EditTaskRequestSchema)
	.handler(async ({ data }) => {
		const { userId } = await getUserId();
		const db = getDatabase();
		switch (data.editType) {
			case "is_completed":
				await db
					.update(task)
					.set({
						completedAt: data.newValue ? new Date() : null,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "title":
				await db
					.update(task)
					.set({
						title: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "description":
				await db
					.update(task)
					.set({
						description: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "category":
				await db
					.update(task)
					.set({
						categoryId: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "is_flagged":
				await db
					.update(task)
					.set({
						isFlagged: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "is_focus":
				await db
					.update(task)
					.set({
						isFocus: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "due_date":
				await db
					.update(task)
					.set({
						dueDate: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			case "order_index":
				await db
					.update(task)
					.set({
						orderIndex: data.newValue,
					})
					.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
				break;
			default:
				break;
		}
	});

export const deleteTask = createServerFn({ method: "POST" })
	.inputValidator(z.object({ taskId: z.uuid() }))
	.handler(async ({ data }) => {
		const { userId } = await getUserId();
		const db = getDatabase();
		await db
			.delete(task)
			.where(and(eq(task.id, data.taskId), eq(task.userId, userId)));
	});
