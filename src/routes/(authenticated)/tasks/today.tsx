import { createFileRoute } from "@tanstack/react-router";
import { Calendar, CheckCircle2, Clock, Plus } from "lucide-react";
import { ModuleHeader } from "@/components/module-header";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export const Route = createFileRoute("/(authenticated)/tasks/today")({
	component: TodayTasksPage,
});

function TodayTasksPage() {
	const today = new Date().toLocaleDateString("en-US", {
		weekday: "long",
		year: "numeric",
		month: "long",
		day: "numeric",
	});

	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={Calendar}
					title="Today's Tasks"
					description={`${today} - Focus on what's important today`}
					buttonText="Add Task for Today"
					buttonIcon={Plus}
					themeColor="green"
				/>

				{/* Today's Stats */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
					<Card className="border-l-4 border-l-orange-500">
						<CardHeader className="pb-3">
							<div className="flex items-center justify-between">
								<Clock className="w-6 h-6 text-orange-500" />
								<div className="text-right">
									<div className="text-xl font-bold text-orange-600">3</div>
									<div className="text-xs text-slate-500">Due Today</div>
								</div>
							</div>
						</CardHeader>
					</Card>

					<Card className="border-l-4 border-l-green-500">
						<CardHeader className="pb-3">
							<div className="flex items-center justify-between">
								<CheckCircle2 className="w-6 h-6 text-green-500" />
								<div className="text-right">
									<div className="text-xl font-bold text-green-600">2</div>
									<div className="text-xs text-slate-500">Completed</div>
								</div>
							</div>
						</CardHeader>
					</Card>

					<Card className="border-l-4 border-l-slate-500">
						<CardHeader className="pb-3">
							<div className="flex items-center justify-between">
								<Calendar className="w-6 h-6 text-slate-500" />
								<div className="text-right">
									<div className="text-xl font-bold text-slate-600">4</div>
									<div className="text-xs text-slate-500">No Date</div>
								</div>
							</div>
						</CardHeader>
					</Card>
				</div>

				{/* Due Today Section */}
				<Card className="mb-6">
					<CardHeader>
						<CardTitle className="flex items-center text-orange-600">
							<Clock className="w-5 h-5 mr-2" />
							Due Today
						</CardTitle>
						<CardDescription>
							Tasks that are scheduled for today and need your attention
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="text-center py-8 text-slate-500">
							<Clock className="w-12 h-12 mx-auto mb-3 text-orange-300" />
							<p className="text-sm">No tasks due today</p>
							<p className="text-xs mt-1">Great! You're all caught up.</p>
						</div>
						{/* Future: Due today tasks will be rendered here */}
						{/* <TaskList tasks={dueTodayTasks} /> */}
					</CardContent>
				</Card>

				{/* Tasks Without Dates */}
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center text-slate-600">
							<Calendar className="w-5 h-5 mr-2" />
							Tasks Without Dates
						</CardTitle>
						<CardDescription>
							Tasks that don't have a specific due date - work on these when you
							have time
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="text-center py-8 text-slate-500">
							<Calendar className="w-12 h-12 mx-auto mb-3 text-slate-300" />
							<p className="text-sm">No undated tasks</p>
							<p className="text-xs mt-1">
								All your tasks have dates assigned.
							</p>
						</div>
						{/* Future: Undated tasks will be rendered here */}
						{/* <TaskList tasks={undatedTasks} /> */}
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
