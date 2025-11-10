import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ModuleHeader } from "@/components/module-header";
import { GroupSummaryCard } from "@/components/group-summary-card";
import { GroupGrid } from "@/components/group-grid";
import { FolderOpen, Plus, Users, Activity, Brain, Heart } from "lucide-react";

export const Route = createFileRoute("/(authenticated)/habits/groups")(({
	component: HabitsGroupsPage,
}));

// Mock data for example groups
const exampleGroups = [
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

function HabitsGroupsPage() {
	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={FolderOpen}
					title="Habit Groups"
					description="Organize your habits into different categories for better tracking"
					buttonText="New Group"
					buttonIcon={Plus}
					themeColor="blue"
				/>

				{/* Groups Grid */}
				<GroupGrid columns={3}>
					{exampleGroups.map((group) => {
						// Map the group data to our component format
						const groupData = {
							id: group.id,
							name: group.name,
							description: group.description,
							icon: group.icon,
							themeColor: group.color === "bg-red-500" ? "red" as const
								: group.color === "bg-purple-500" ? "purple" as const
								: group.color === "bg-blue-500" ? "blue" as const
								: "blue" as const,
							progressPercent: group.completionRate,
							progressLabel: "Success Rate",
							leftBottomText: `${group.habitCount} habits`,
							rightBottomText: "Last 30 days",
							actionText: "View Habits",
							actionHref: `/habits/all?group=${group.id}`,
						}

						return (
							<GroupSummaryCard
								key={group.id}
								group={groupData}
								onSettingsClick={(groupId) => console.log(`Settings clicked for ${groupId}`)}
							/>
						)
					})}
				</GroupGrid>

				{/* Create New Group Section */}
				<Card className="border-2 border-dashed border-slate-300 dark:border-slate-600 mb-6">
					<CardContent className="pt-6">
						<div className="text-center py-8">
							<FolderOpen className="w-12 h-12 mx-auto mb-4 text-slate-400" />
							<h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
								Create a New Group
							</h3>
							<p className="text-sm text-slate-600 dark:text-slate-400 mb-4 max-w-md mx-auto">
								Group related habits together for better organization. Create groups for health, 
								productivity, relationships, or any category that helps you stay focused.
							</p>
							<Button className="bg-blue-500 hover:bg-blue-600">
								<Plus className="w-4 h-4 mr-2" />
								Create Group
							</Button>
						</div>
						{/* Future: Group creation form will be here */}
						{/* <CreateGroupForm onSubmit={handleCreateGroup} /> */}
					</CardContent>
				</Card>

				{/* Group Management Instructions */}
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center">
							<Users className="w-5 h-5 mr-2 text-slate-600" />
							Group Management
						</CardTitle>
						<CardDescription>
							Tips for organizing your habits with groups
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
							<div>
								<h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
									Creating Groups
								</h4>
								<ul className="space-y-1 text-slate-600 dark:text-slate-400">
									<li>• Group habits by theme or category</li>
									<li>• Use descriptive names and colors</li>
									<li>• Add descriptions to clarify the group's focus</li>
								</ul>
							</div>
							<div>
								<h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
									Managing Habits
								</h4>
								<ul className="space-y-1 text-slate-600 dark:text-slate-400">
									<li>• Assign habits to groups when creating them</li>
									<li>• Move habits between groups as needed</li>
									<li>• Track group-level progress and trends</li>
								</ul>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}