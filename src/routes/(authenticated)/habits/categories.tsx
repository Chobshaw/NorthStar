import { createFileRoute } from "@tanstack/react-router";
import { Activity, Brain, FolderOpen, Heart, Plus, Users } from "lucide-react";
import { CategoryGrid } from "@/components/category-grid";
import { CategorySummaryCard } from "@/components/category-summary-card";
import { ModuleHeader } from "@/components/module-header";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export const Route = createFileRoute("/(authenticated)/habits/categories")({
	component: HabitsCategoriesPage,
});

// Mock data for example categories
const exampleCategories = [
	{
		id: "1",
		name: "Health & Fitness",
		description: "Habits related to physical health and fitness",
		icon: Heart,
		color: "bg-red-500",
		habitCount: 4,
		completionRate: 85,
	},
	{
		id: "2",
		name: "Personal Development",
		description: "Learning and self-improvement habits",
		icon: Brain,
		color: "bg-purple-500",
		habitCount: 3,
		completionRate: 92,
	},
	{
		id: "3",
		name: "Daily Routines",
		description: "Morning and evening routine habits",
		icon: Activity,
		color: "bg-blue-500",
		habitCount: 5,
		completionRate: 78,
	},
];

function HabitsCategoriesPage() {
	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={FolderOpen}
					title="Habit Categories"
					description="Organise your habits into different categories for better tracking"
					buttonText="New Category"
					buttonIcon={Plus}
					themeColor="blue"
				/>

				{/* Categories Grid */}
				<CategoryGrid columns={3}>
					{exampleCategories.map((category) => {
						// Map the category data to our component format
						const categoryData = {
							id: category.id,
							name: category.name,
							description: category.description,
							icon: category.icon,
							themeColor:
								category.color === "bg-red-500"
									? ("red" as const)
									: category.color === "bg-purple-500"
										? ("purple" as const)
										: category.color === "bg-blue-500"
											? ("blue" as const)
											: ("blue" as const),
							progressPercent: category.completionRate,
							progressLabel: "Success Rate",
							leftBottomText: `${category.habitCount} habits`,
							rightBottomText: "Last 30 days",
							actionText: "View Habits",
							actionHref: `/habits/all?category=${category.id}`,
						};

						return (
							<CategorySummaryCard
								key={category.id}
								category={categoryData}
								onSettingsClick={(categoryId) =>
									console.log(`Settings clicked for ${categoryId}`)
								}
							/>
						);
					})}
				</CategoryGrid>

				{/* Create New Category Section */}
				<Card className="border-2 border-dashed border-slate-300 dark:border-slate-600 mb-6">
					<CardContent className="pt-6">
						<div className="text-center py-8">
							<FolderOpen className="w-12 h-12 mx-auto mb-4 text-slate-400" />
							<h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
								Create a New Category
							</h3>
							<p className="text-sm text-slate-600 dark:text-slate-400 mb-4 max-w-md mx-auto">
								Categorise related habits together for better organisation.
								Create categories for health, productivity, relationships, or
								any category that helps you stay focused.
							</p>
							<Button className="bg-blue-500 hover:bg-blue-600">
								<Plus className="w-4 h-4 mr-2" />
								Create Category
							</Button>
						</div>
						{/* Future: Category creation form will be here */}
						{/* <CreateCategoryForm onSubmit={handleCreateCategory} /> */}
					</CardContent>
				</Card>

				{/* Category Management Instructions */}
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center">
							<Users className="w-5 h-5 mr-2 text-slate-600" />
							Category Management
						</CardTitle>
						<CardDescription>
							Tips for organising your habits with categories
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
							<div>
								<h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
									Creating Categories
								</h4>
								<ul className="space-y-1 text-slate-600 dark:text-slate-400">
									<li>• Categorise habits by theme or category</li>
									<li>• Use descriptive names and colors</li>
									<li>• Add descriptions to clarify the category's focus</li>
								</ul>
							</div>
							<div>
								<h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
									Managing Habits
								</h4>
								<ul className="space-y-1 text-slate-600 dark:text-slate-400">
									<li>• Assign habits to categories when creating them</li>
									<li>• Move habits between categories as needed</li>
									<li>• Track category-level progress and trends</li>
								</ul>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
