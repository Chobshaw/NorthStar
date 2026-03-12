import { createFileRoute } from "@tanstack/react-router";
import {
	Calendar,
	CheckCircle2,
	Clock,
	Flame,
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

export const Route = createFileRoute("/(authenticated)/habits/today")({
	component: TodayHabitsPage,
});

function TodayHabitsPage() {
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
					title="Today's Habits"
					description={`${today} - Track your daily habits and build consistency`}
					buttonText="Add Habit for Today"
					buttonIcon={Plus}
					themeColor="blue"
				/>

				{/* Today's Stats */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
					<StatsCard
						icon={Target}
						value={5}
						label="Habits Due Today"
						sublabel="Ready to track"
						themeColor="blue"
					/>

					<StatsCard
						icon={CheckCircle2}
						value={3}
						label="Completed Today"
						sublabel="Great progress!"
						themeColor="green"
					/>

					<StatsCard
						icon={Flame}
						value={12}
						label="Current Streaks"
						sublabel="Keep it up!"
						themeColor="orange"
					/>
				</div>

				{/* Today's Habits Section */}
				<Card className="mb-6">
					<CardHeader>
						<CardTitle className="flex items-center text-blue-600">
							<Calendar className="w-5 h-5 mr-2" />
							Today's Habit Check-ins
						</CardTitle>
						<CardDescription>
							Track your habits for today and maintain your streaks
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="text-center py-8 text-slate-500">
							<Calendar className="w-12 h-12 mx-auto mb-3 text-blue-300" />
							<p className="text-sm">No habits scheduled for today</p>
							<p className="text-xs mt-1">
								Add some habits to start building consistency.
							</p>
						</div>
						{/* Future: Today's habits will be rendered here */}
						{/* <TodayHabitsList habits={todayHabits} onComplete={handleComplete} /> */}
					</CardContent>
				</Card>

				{/* Habit Streaks Section */}
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center text-orange-600">
							<Flame className="w-5 h-5 mr-2" />
							Active Streaks
						</CardTitle>
						<CardDescription>
							Your ongoing habit streaks - keep the momentum going!
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="text-center py-8 text-slate-500">
							<Flame className="w-12 h-12 mx-auto mb-3 text-orange-300" />
							<p className="text-sm">No active streaks</p>
							<p className="text-xs mt-1">
								Complete habits consistently to start building streaks.
							</p>
						</div>
						{/* Future: Active streaks will be rendered here */}
						{/* <HabitStreaksList streaks={activeStreaks} /> */}
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
