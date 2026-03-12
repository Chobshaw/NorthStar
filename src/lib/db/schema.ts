import {
	boolean,
	date,
	doublePrecision,
	pgTable,
	text,
	timestamp,
	unique,
	uuid,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm/sql/sql";

export const user = pgTable("user", {
	id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
	clerkId: text("clerk_id").notNull().unique(),
	firstName: text("first_name").notNull(),
	lastName: text("last_name").notNull(),
	email: text("email").notNull().unique(),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.defaultNow()
		.$onUpdate(() => new Date())
		.notNull(),
});

export const task = pgTable(
	"task",
	{
		id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
		userId: uuid("user_id")
			.references(() => user.id, { onDelete: "cascade" })
			.notNull(),
		title: text("title").notNull(),
		description: text("description"),
		categoryId: uuid("category_id").references(() => category.id, {
			onDelete: "set null",
		}),
		isFlagged: boolean("is_flagged").default(false).notNull(),
		isFocus: boolean("is_focus").default(false).notNull(),
		dueDate: date("due_date", { mode: "date" }),
		completedAt: timestamp("completed_at", { withTimezone: true }),
		orderIndex: doublePrecision("order_index")
			.default(sql`extract(epoch from now())`)
			.notNull(),
		createdAt: timestamp("created_at", { withTimezone: true })
			.defaultNow()
			.notNull(),
		updatedAt: timestamp("updated_at", { withTimezone: true })
			.defaultNow()
			.$onUpdate(() => new Date())
			.notNull(),
	},
	(t) => [unique("task_user_order_idx").on(t.userId, t.orderIndex)],
);

export const category = pgTable("category", {
	id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
	userId: uuid("user_id")
		.references(() => user.id, { onDelete: "cascade" })
		.notNull(),
	name: text("name").notNull(),
	color: text("color").notNull(),
	createdAt: timestamp("created_at", { withTimezone: true })
		.defaultNow()
		.notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true })
		.defaultNow()
		.$onUpdate(() => new Date())
		.notNull(),
});
