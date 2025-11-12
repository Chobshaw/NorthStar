import { createFileRoute } from "@tanstack/react-router";
import {
	BarChart3,
	Calendar,
	FolderOpen,
	List,
	Settings,
	TrendingUp,
} from "lucide-react";
import { ModuleLayout, type NavigationItem } from "@/components/module-layout";

const navigationItems: NavigationItem[] = [
	{
		title: "Overview",
		href: "/habits",
		icon: TrendingUp,
	},
	{
		title: "All Habits",
		href: "/habits/all",
		icon: List,
	},
	{
		title: "Today",
		href: "/habits/today",
		icon: Calendar,
	},
	{
		title: "Categories",
		href: "/habits/categories",
		icon: FolderOpen,
	},
	{
		title: "Analytics",
		href: "/habits/analytics",
		icon: BarChart3,
	},
	{
		title: "Settings",
		href: "/habits/settings",
		icon: Settings,
	},
];

export const Route = createFileRoute("/(authenticated)/habits")({
	component: HabitsLayout,
});

function HabitsLayout() {
	return (
		<ModuleLayout
			moduleName="Habits"
			moduleDescription="Build lasting positive habits with tracking and insights"
			moduleIcon={TrendingUp}
			navigationItems={navigationItems}
			themeColor="blue"
		/>
	);
}
