import { createFileRoute } from "@tanstack/react-router";

import {
	Calendar,
	CheckCircle,
	FolderOpen,
	List,
	Settings,
} from "lucide-react";
import { ModuleLayout, type NavigationItem } from "@/components/module-layout";

const navigationItems: NavigationItem[] = [
	{
		title: "Tasks",
		href: "/tasks/tasks",
		icon: CheckCircle,
	},
	{
		title: "All Tasks (Old)",
		href: "/tasks/all",
		icon: List,
	},
	{
		title: "Today (Old)",
		href: "/tasks/today",
		icon: Calendar,
	},
	{
		title: "Categories",
		href: "/tasks/categories",
		icon: FolderOpen,
	},
	{
		title: "Settings",
		href: "/tasks/settings",
		icon: Settings,
	},
];

export const Route = createFileRoute("/(authenticated)/tasks")({
	component: TasksLayout,
});

function TasksLayout() {
	return (
		<ModuleLayout
			moduleName="Tasks"
			moduleDescription="Organise and track your daily tasks"
			moduleIcon={CheckCircle}
			navigationItems={navigationItems}
			themeColor="green"
		/>
	);
}
