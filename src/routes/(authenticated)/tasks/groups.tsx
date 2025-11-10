import { createFileRoute } from "@tanstack/react-router";
import {
	Briefcase,
	FolderOpen,
	Home,
	Plus,
	Star,
	Users,
} from "lucide-react";
import { ModuleHeader } from "@/components/module-header";
import { GroupSummaryCard } from "@/components/group-summary-card";
import { GroupGrid } from "@/components/group-grid";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export const Route = createFileRoute("/(authenticated)/tasks/groups")({
	component: TaskGroupsPage,
});

// Mock data for example groups
const exampleGroups = [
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

function TaskGroupsPage() {
	return (
		<div className="p-6">
			<div className="max-w-7xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={FolderOpen}
					title="Task Groups"
					description="Organize your tasks into different categories and projects"
					buttonText="New Group"
					buttonIcon={Plus}
					themeColor="green"
				/>

				{/* Groups Grid */}
				<GroupGrid columns={3}>
					{exampleGroups.map((group) => {
						const completionRate = Math.round(
							(group.completedCount / group.taskCount) * 100,
						)

						// Map the group data to our component format
						const groupData = {
							id: group.id,
							name: group.name,
							description: group.description,
							icon: group.icon,
							themeColor: group.color === "bg-blue-500" ? "blue" as const
								: group.color === "bg-green-500" ? "green" as const
								: group.color === "bg-purple-500" ? "purple" as const
								: "green" as const,
							progressPercent: completionRate,
							progressLabel: "Progress",
							leftBottomText: `${group.completedCount} completed`,
							rightBottomText: `${group.taskCount} total`,
							actionText: "View Tasks",
							actionHref: `/tasks/all?group=${group.id}`,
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
				<Card className="border-2 border-dashed border-slate-300 dark:border-slate-600">
					<CardContent className="pt-6">
						<div className="text-center py-8">
							<FolderOpen className="w-12 h-12 mx-auto mb-4 text-slate-400" />
							<h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-2">
								Create a New Group
							</h3>
							<p className="text-sm text-slate-600 dark:text-slate-400 mb-4 max-w-md mx-auto">
								Group related tasks together to stay organized. You can create
								groups for work, personal projects, events, or any category that
								helps you.
							</p>
							<Button className="bg-purple-500 hover:bg-purple-600">
								<Plus className="w-4 h-4 mr-2" />
								Create Group
							</Button>
						</div>
						{/* Future: Group creation form will be here */}
						{/* <CreateGroupForm onSubmit={handleCreateGroup} /> */}
					</CardContent>
				</Card>

				{/* Group Management Instructions */}
				<Card className="mt-6">
					<CardHeader>
						<CardTitle className="flex items-center">
							<Users className="w-5 h-5 mr-2 text-slate-600" />
							Group Management
						</CardTitle>
						<CardDescription>
							Tips for organizing your tasks with groups
						</CardDescription>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
							<div>
								<h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
									Creating Groups
								</h4>
								<ul className="space-y-1 text-slate-600 dark:text-slate-400">
									<li>• Create groups for different areas of your life</li>
									<li>• Use descriptive names and colors</li>
									<li>• Add descriptions to clarify the group's purpose</li>
								</ul>
							</div>
							<div>
								<h4 className="font-medium text-slate-900 dark:text-slate-100 mb-2">
									Managing Tasks
								</h4>
								<ul className="space-y-1 text-slate-600 dark:text-slate-400">
									<li>• Assign tasks to groups when creating them</li>
									<li>• Move tasks between groups as needed</li>
									<li>• Filter tasks by group in the All Tasks view</li>
								</ul>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
