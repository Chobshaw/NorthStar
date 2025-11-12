import { createFileRoute } from "@tanstack/react-router";
import {
	Activity,
	Award,
	Calendar,
	Flame,
	FolderOpen,
	Plus,
	Target,
	TrendingUp,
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

export const Route = createFileRoute("/(authenticated)/habits/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Welcome Section */}
				<div className="mb-8">
					<ModuleHeader
						title="Welcome to Habits"
						description="Build lasting positive habits and track your progress"
						buttonText="New Habit"
						buttonIcon={Plus}
						themeColor="blue"
						size="large"
					/>

					{/* Quick Stats */}
					<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
						<StatsCard
							icon={TrendingUp}
							value={8}
							label="Active Habits"
							sublabel="Tracking"
							themeColor="blue"
						/>

						<StatsCard
							icon={Flame}
							value="23"
							label="Best Streak"
							sublabel="Days"
							themeColor="orange"
						/>

						<StatsCard
							icon={Target}
							value="87%"
							label="Success Rate"
							sublabel="This Month"
							themeColor="green"
						/>

						<StatsCard
							icon={Award}
							value={156}
							label="Total Completions"
							sublabel="All Time"
							themeColor="purple"
						/>
					</div>
				</div>

				{/* Quick Actions */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					<Card className="hover:shadow-lg transition-shadow duration-200">
						<CardHeader>
							<div className="flex items-center space-x-3">
								<div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
									<Activity className="w-6 h-6 text-blue-600 dark:text-blue-400" />
								</div>
								<div>
									<CardTitle className="text-xl">All Habits</CardTitle>
									<CardDescription>
										View and manage all your habits
									</CardDescription>
								</div>
							</div>
						</CardHeader>
						<CardContent>
							<Button className="w-full bg-blue-500 hover:bg-blue-600" asChild>
								<a href="/habits/all">View All Habits</a>
							</Button>
						</CardContent>
					</Card>

					<Card className="hover:shadow-lg transition-shadow duration-200">
						<CardHeader>
							<div className="flex items-center space-x-3">
								<div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
									<Calendar className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
								</div>
								<div>
									<CardTitle className="text-xl">Today's Habits</CardTitle>
									<CardDescription>
										Focus on today's habit tracking
									</CardDescription>
								</div>
							</div>
						</CardHeader>
						<CardContent>
							<Button
								className="w-full bg-indigo-500 hover:bg-indigo-600"
								asChild
							>
								<a href="/habits/today">Check In Today</a>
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
									<CardTitle className="text-xl">Habit Categories</CardTitle>
									<CardDescription>Organise habits by category</CardDescription>
								</div>
							</div>
						</CardHeader>
						<CardContent>
							<Button
								className="w-full bg-purple-500 hover:bg-purple-600"
								asChild
							>
								<a href="/habits/categories">Manage Categories</a>
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
