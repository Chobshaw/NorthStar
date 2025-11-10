import { createFileRoute } from "@tanstack/react-router";
import { List, Plus } from "lucide-react";
import { ModuleHeader } from "@/components/module-header";
import { SearchFilterBar } from "@/components/search-filter-bar";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export const Route = createFileRoute("/(authenticated)/habits/all")({
	component: AllHabitsPage,
});

function AllHabitsPage() {
	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={List}
					title="All Habits"
					description="View and manage all your habits in one place"
					buttonText="New Habit"
					buttonIcon={Plus}
					themeColor="blue"
				/>

				{/* Search and Filter Bar */}
				<SearchFilterBar
					placeholder="Search habits..."
					themeColor="blue"
				/>

				{/* Habits Content Placeholder */}
				<Card>
					<CardHeader>
						<CardTitle>Habit List</CardTitle>
						<CardDescription>
							Your habits will appear here. This is a placeholder for the actual
							habit implementation.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="text-center py-12 text-slate-500">
							<List className="w-16 h-16 mx-auto mb-4 text-slate-300" />
							<h3 className="text-lg font-medium mb-2">No habits yet</h3>
							<p className="text-sm mb-4">
								Create your first habit to start building lasting positive
								changes
							</p>
							<Button className="bg-blue-500 hover:bg-blue-600">
								<Plus className="w-4 h-4 mr-2" />
								Create Habit
							</Button>
						</div>

						{/* Future: Habit list component will be rendered here */}
						{/* <HabitList habits={habits} /> */}
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
