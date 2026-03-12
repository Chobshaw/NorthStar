import { createFileRoute } from "@tanstack/react-router";
import {
	Award,
	BarChart3,
	Calendar,
	Flame,
	Target,
	TrendingUp,
} from "lucide-react";
import { ModuleHeader } from "@/components/module-header";
import { StatsCard } from "@/components/stats-card";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export const Route = createFileRoute("/(authenticated)/habits/analytics")({
	component: HabitsAnalyticsPage,
});

function HabitsAnalyticsPage() {
	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={BarChart3}
					title="Habit Analytics"
					description="Analyze your habit patterns and track your progress over time"
					themeColor="blue"
				/>

				{/* Analytics Stats */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
					<StatsCard
						icon={TrendingUp}
						value="87%"
						label="Overall Success Rate"
						sublabel="Last 30 days"
						themeColor="green"
					/>

					<StatsCard
						icon={Calendar}
						value={26}
						label="Active Days"
						sublabel="This month"
						themeColor="blue"
					/>

					<StatsCard
						icon={Flame}
						value={23}
						label="Longest Streak"
						sublabel="Personal best"
						themeColor="orange"
					/>

					<StatsCard
						icon={Award}
						value={8}
						label="Habits Mastered"
						sublabel="All time"
						themeColor="purple"
					/>
				</div>

				{/* Charts Placeholder */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
					<Card>
						<CardHeader>
							<CardTitle>Weekly Progress</CardTitle>
							<CardDescription>
								Your habit completion rate over the past few weeks
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="text-center py-12 text-slate-500">
								<BarChart3 className="w-16 h-16 mx-auto mb-4 text-slate-300" />
								<p className="text-sm">Progress chart will appear here</p>
								<p className="text-xs mt-1">Track your consistency over time</p>
							</div>
							{/* Future: Weekly progress chart */}
							{/* <WeeklyProgressChart data={weeklyData} /> */}
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Habit Breakdown</CardTitle>
							<CardDescription>
								See which habits you complete most consistently
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="text-center py-12 text-slate-500">
								<Target className="w-16 h-16 mx-auto mb-4 text-slate-300" />
								<p className="text-sm">
									Habit breakdown chart will appear here
								</p>
								<p className="text-xs mt-1">
									Identify your strongest and weakest habits
								</p>
							</div>
							{/* Future: Habit breakdown chart */}
							{/* <HabitBreakdownChart data={habitData} /> */}
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Streak Analysis</CardTitle>
							<CardDescription>
								Analyze your habit streaks and consistency patterns
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="text-center py-12 text-slate-500">
								<Flame className="w-16 h-16 mx-auto mb-4 text-slate-300" />
								<p className="text-sm">Streak analysis will appear here</p>
								<p className="text-xs mt-1">
									See your habit momentum over time
								</p>
							</div>
							{/* Future: Streak analysis chart */}
							{/* <StreakAnalysisChart data={streakData} /> */}
						</CardContent>
					</Card>

					<Card>
						<CardHeader>
							<CardTitle>Monthly Summary</CardTitle>
							<CardDescription>
								Monthly overview of your habit performance
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="text-center py-12 text-slate-500">
								<Calendar className="w-16 h-16 mx-auto mb-4 text-slate-300" />
								<p className="text-sm">Monthly summary will appear here</p>
								<p className="text-xs mt-1">See how you performed each month</p>
							</div>
							{/* Future: Monthly summary chart */}
							{/* <MonthlySummaryChart data={monthlyData} /> */}
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
