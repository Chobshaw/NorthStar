import { createFileRoute } from "@tanstack/react-router";
import {
	Calendar,
	CheckCircle2,
	Clock,
	FolderOpen,
	Plus,
	Target,
} from "lucide-react";
import { ModuleHeader } from "@/components/module-header";
import { StatsCard } from "@/components/stats-card";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export const Route = createFileRoute("/(authenticated)/tasks/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Welcome Section */}
				<div className="mb-8">
					<ModuleHeader
						title="Welcome to Tasks"
						description="Stay organised and productive with your task management"
						buttonText="New Task"
						buttonIcon={Plus}
						themeColor="green"
						size="large"
					/>

					{/* Quick Stats */}
					<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
						<StatsCard
							icon={CheckCircle2}
							value={24}
							label="Active Tasks"
							sublabel="Total"
							themeColor="green"
						/>

						<StatsCard
							icon={Clock}
							value={3}
							label="Due Today"
							sublabel="Due"
							themeColor="orange"
						/>

						<StatsCard
							icon={Target}
							value={12}
							label="Completed"
							sublabel="This Week"
							themeColor="blue"
						/>

						<StatsCard
							icon={FolderOpen}
							value={5}
							label="Task Categories"
							sublabel="Active"
							themeColor="purple"
						/>
					</div>
				</div>

				{/* Quick Actions */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					<Card className="hover:shadow-lg transition-shadow duration-200">
						<CardHeader>
							<div className="flex items-center space-x-3">
								<div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
									<CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
								</div>
								<div>
									<CardTitle className="text-xl">All Tasks</CardTitle>
									<CardDescription>
										View and manage all your tasks
									</CardDescription>
								</div>
							</div>
						</CardHeader>
						<CardContent>
							<Button
								className="w-full bg-green-500 hover:bg-green-600"
								asChild
							>
								<a href="/tasks/all">View All Tasks</a>
							</Button>
						</CardContent>
					</Card>

					<Card className="hover:shadow-lg transition-shadow duration-200">
						<CardHeader>
							<div className="flex items-center space-x-3">
								<div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
									<Calendar className="w-6 h-6 text-orange-600 dark:text-orange-400" />
								</div>
								<div>
									<CardTitle className="text-xl">Today's Tasks</CardTitle>
									<CardDescription>Focus on what's due today</CardDescription>
								</div>
							</div>
						</CardHeader>
						<CardContent>
							<Button
								className="w-full bg-orange-500 hover:bg-orange-600"
								asChild
							>
								<a href="/tasks/today">View Today's Tasks</a>
							</Button>
						</CardContent>
					</Card>

					<Card className="hover:shadow-lg transition-shadow duration-200">
						<CardHeader>
							<div className="flex items-center space-x-3">
								<div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
									<FolderOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
								</div>
								<div>
									<CardTitle className="text-xl">Task Categories</CardTitle>
									<CardDescription>Organise tasks by category</CardDescription>
								</div>
							</div>
						</CardHeader>
						<CardContent>
							<Button
								className="w-full bg-purple-500 hover:bg-purple-600"
								asChild
							>
								<a href="/tasks/categories">Manage Categories</a>
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
