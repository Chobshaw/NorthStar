import { AlertCircle, CheckCircle2, Clock, List, Percent } from "lucide-react";
import { StatsCard } from "@/components/stats-card";
import type { Task } from "@/routes/(authenticated)/tasks/-tasks/types";

interface StatsCardGridProps {
	tasks: Task[];
	view: "today" | "all";
	category?: string;
}

export function StatsCardGrid({ tasks, view, category }: StatsCardGridProps) {
	// Calculate stats based on tasks
	const stats = {
		all: {
			active: tasks.filter((t) => !t.isCompleted).length,
			overdue: tasks.filter((t) => {
				if (!t.dueDate || t.isCompleted) return false;
				const today = new Date();
				today.setHours(0, 0, 0, 0);
				return new Date(t.dueDate).getTime() < today.getTime();
			}).length,
			// Placeholder for weekly completion rate
			weeklyCompletionRate: 73,
		},
		today: {
			// TODO: Calculate from filtered results when backend filtering is implemented
			completed: 3,
			total: 8,
			remaining: 5,
		},
		category: {
			// TODO: Calculate from filtered results when backend filtering is implemented
			total: 15,
			dueToday: 3,
			overdue: 2,
		},
	};

	const getStatsCards = () => {
		if (view === "today") {
			return [
				<StatsCard
					key="completed"
					icon={CheckCircle2}
					value={`${stats.today.completed}/${stats.today.total}`}
					label="Completed Today"
					themeColor="green"
				/>,
				<StatsCard
					key="remaining"
					icon={Clock}
					value={stats.today.remaining}
					label="Remaining"
					themeColor="orange"
				/>,
			];
		}
		if (category) {
			return [
				<StatsCard
					key="total"
					icon={List}
					value={stats.category.total}
					label={`${category} Tasks`}
					themeColor="green"
				/>,
				<StatsCard
					key="due-today"
					icon={Clock}
					value={stats.category.dueToday}
					label="Due Today"
					themeColor="orange"
				/>,
				<StatsCard
					key="overdue"
					icon={AlertCircle}
					value={stats.category.overdue}
					label="Overdue"
					themeColor="red"
				/>,
			];
		}
		return [
			<StatsCard
				key="active"
				icon={List}
				value={stats.all.active}
				label="Active Tasks"
				themeColor="green"
			/>,
			<StatsCard
				key="overdue"
				icon={AlertCircle}
				value={stats.all.overdue}
				label="Overdue"
				themeColor="red"
			/>,
			<StatsCard
				key="completion"
				icon={Percent}
				value={`${stats.all.weeklyCompletionRate}%`}
				label="Weekly Completion"
				themeColor="blue"
			/>,
		];
	};

	return (
		<div className="mb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
			{getStatsCards()}
		</div>
	);
}
