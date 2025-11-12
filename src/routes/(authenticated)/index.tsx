import { createFileRoute } from "@tanstack/react-router";
import {
	ArrowRight,
	Calendar,
	CheckCircle,
	DollarSign,
	Dumbbell,
	Star,
	Target,
	TrendingUp,
} from "lucide-react";
import { SummaryCard } from "@/components/summary-card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/(authenticated)/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
			{/* Hero Section */}
			<div className="px-6 py-12 md:px-12 lg:px-16">
				<div className="max-w-7xl mx-auto">
					{/* Header */}
					<div className="text-center mb-16">
						<div className="flex justify-center items-center mb-6">
							<Star className="w-16 h-16 text-yellow-500 mr-4" />
							<h1 className="text-7xl md:text-8xl lg:text-9xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
								NorthStar
							</h1>
							<Star className="w-16 h-16 text-yellow-500 ml-4" />
						</div>
						<p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
							Your comprehensive life planning companion. Track habits, manage
							tasks, monitor finances, and optimize workouts - all in one place.
						</p>
						<div className="flex justify-center gap-4">
							<Button
								size="lg"
								className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
							>
								Get Started
								<ArrowRight className="w-5 h-5 ml-2" />
							</Button>
							<Button variant="outline" size="lg">
								Learn More
							</Button>
						</div>
					</div>

					{/* Quick Stats Section */}
					<div className="mb-16 text-center">
						<h2 className="text-3xl font-bold mb-8 text-slate-800 dark:text-slate-200">
							Your Progress at a Glance
						</h2>
						<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
							<div className="text-center">
								<div className="text-4xl font-bold text-green-600 mb-2">
									156
								</div>
								<div className="text-slate-600 dark:text-slate-300">
									Tasks Completed
								</div>
							</div>
							<div className="text-center">
								<div className="text-4xl font-bold text-blue-600 mb-2">89%</div>
								<div className="text-slate-600 dark:text-slate-300">
									Weekly Goals
								</div>
							</div>
							<div className="text-center">
								<div className="text-4xl font-bold text-emerald-600 mb-2">
									$1,240
								</div>
								<div className="text-slate-600 dark:text-slate-300">
									Monthly Savings
								</div>
							</div>
							<div className="text-center">
								<div className="text-4xl font-bold text-orange-600 mb-2">
									72
								</div>
								<div className="text-slate-600 dark:text-slate-300">
									Workouts Done
								</div>
							</div>
						</div>
					</div>

					{/* Modules Grid */}
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
						<SummaryCard
							title="Tasks"
							description="Organise and prioritize your daily tasks with smart scheduling and progress tracking."
							icon={CheckCircle}
							mainStat={24}
							mainStatLabel="Active"
							stats={[
								{ icon: Target, label: "12 completed this week" },
								{ icon: Calendar, label: "3 due today" },
							]}
							buttonText="Manage Tasks"
							themeColor="green"
						/>

						<SummaryCard
							title="Habits"
							description="Build lasting positive habits with streak tracking and intelligent reminders."
							icon={TrendingUp}
							mainStat="87%"
							mainStatLabel="Success"
							stats={[
								{ icon: Target, label: "8 habits tracked" },
								{ icon: Calendar, label: "23-day best streak" },
							]}
							buttonText="Track Habits"
							themeColor="blue"
						/>

						<SummaryCard
							title="Finances"
							description="Monitor expenses, track budgets, and achieve your financial goals with insights."
							icon={DollarSign}
							mainStat="$3,240"
							mainStatLabel="Saved"
							stats={[
								{ icon: TrendingUp, label: "+12% vs last month" },
								{ icon: Target, label: "5 budget categories" },
							]}
							buttonText="View Finances"
							themeColor="emerald"
						/>

						<SummaryCard
							title="Workouts"
							description="Plan workouts, track progress, and reach your fitness goals with detailed analytics."
							icon={Dumbbell}
							mainStat={18}
							mainStatLabel="This Month"
							stats={[
								{ icon: TrendingUp, label: "+15% strength gain" },
								{ icon: Calendar, label: "4 sessions this week" },
							]}
							buttonText="Start Workout"
							themeColor="orange"
						/>
					</div>
				</div>
			</div>
		</div>
	);
}
