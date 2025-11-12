import { createFileRoute } from "@tanstack/react-router";
import { Briefcase, FolderOpen, Home, Plus, Star, Users } from "lucide-react";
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

export const Route = createFileRoute("/(authenticated)/tasks/categories")({
	component: TaskCategoriesPage,
});

// Mock data for example categories
const exampleCategories = [
	{
		id: "1",
		name: "Work Tasks",
		description: "Tasks related to work and professional projects",
		icon: Briefcase,
		color: "bg-blue-500",
		taskCount: 12,
		completedCount: 8,
	},
	{
		id: "2",
		name: "Personal",
		description: "Personal tasks and household items",
		icon: Home,
		color: "bg-green-500",
		taskCount: 7,
		completedCount: 4,
	},
	{
		id: "3",
		name: "Holiday Planning",
		description: "Tasks for upcoming vacation and travel",
		icon: Star,
		color: "bg-purple-500",
		taskCount: 5,
		completedCount: 2,
	},
];

function TaskCategoriesPage() {
	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={FolderOpen}
					title="Task Categories"
					description="Organise your tasks into different categories and projects"
					buttonText="New Category"
					buttonIcon={Plus}
					themeColor="green"
				/>

				{/* Categories Grid */}
				<CategoryGrid columns={3}>
					{exampleCategories.map((category) => {
						const completionRate = Math.round(
							(category.completedCount / category.taskCount) * 100,
						);

						// Map the category data to our component format
						const categoryData = {
							id: category.id,
							name: category.name,
							description: category.description,
							icon: category.icon,
							themeColor:
								category.color === "bg-blue-500"
									? ("blue" as const)
									: category.color === "bg-green-500"
										? ("green" as const)
										: category.color === "bg-purple-500"
											? ("purple" as const)
											: ("green" as const),
							progressPercent: completionRate,
							progressLabel: "Progress",
							leftBottomText: `${category.completedCount} completed`,
							rightBottomText: `${category.taskCount} total`,
							actionText: "View Tasks",
							actionHref: `/tasks/all?category=${category.id}`,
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
				<Card className="border-2 border-dashed border-slate-300 dark:border-slate-600">
					<CardContent className="pt-6">
						<div className="text-center py-8">
							<FolderOpen className="w-12 h-12 mx-auto mb-4 text-slate-400" />
							<h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
								Create a New Category
							</h3>
							<p className="text-sm text-slate-600 dark:text-slate-400 mb-4 max-w-md mx-auto">
								Categorise related tasks together to stay organised. You can
								create categories for work, personal projects, events, or any
								category that helps you.
							</p>
							<Button className="bg-purple-500 hover:bg-purple-600">
								<Plus className="w-4 h-4 mr-2" />
								Create Category
							</Button>
						</div>
						{/* Future: Category creation form will be here */}
						{/* <CreateCategoryForm onSubmit={handleCreateCategory} /> */}
					</CardContent>
				</Card>

				{/* Category Management Instructions */}
				<Card className="mt-6">
					<CardHeader>
						<CardTitle className="flex items-center">
							<Users className="w-5 h-5 mr-2 text-slate-600" />
							Category Management
						</CardTitle>
						<CardDescription>
							Tips for organizing your tasks with categories
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
							<div>
								<h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
									Creating Categories
								</h4>
								<ul className="space-y-1 text-slate-600 dark:text-slate-400">
									<li>• Create categories for different areas of your life</li>
									<li>• Use descriptive names and colors</li>
									<li>• Add descriptions to clarify the category's purpose</li>
								</ul>
							</div>
							<div>
								<h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
									Managing Tasks
								</h4>
								<ul className="space-y-1 text-slate-600 dark:text-slate-400">
									<li>• Assign tasks to categories when creating them</li>
									<li>• Move tasks between categories as needed</li>
									<li>• Filter tasks by category in the All Tasks view</li>
								</ul>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
