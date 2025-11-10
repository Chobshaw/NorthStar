import { Link, Outlet, useLocation } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { tv } from "tailwind-variants";
import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuList,
} from "@/components/ui/navigation-menu";

export interface NavigationItem {
	title: string;
	href: string;
	icon: LucideIcon;
}

const moduleLayoutVariants = tv({
	slots: {
		container: "min-h-screen bg-gradient-to-br",
		header:
			"bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b sticky top-0 z-10",
		iconContainer: "p-2 rounded-lg shadow-sm bg-gradient-to-br",
		activeTab:
			"flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap text-white shadow-sm bg-gradient-to-r",
		inactiveTab:
			"flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap text-slate-600 dark:text-slate-400 transition-colors",
	},
	variants: {
		themeColor: {
			green: {
				container:
					"from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950",
				header: "border-green-200 dark:border-green-800",
				iconContainer: "from-green-500 to-emerald-600",
				activeTab: "from-green-500 to-emerald-600",
				inactiveTab:
					"hover:text-green-600 dark:hover:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/20",
			},
			blue: {
				container:
					"from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950",
				header: "border-blue-200 dark:border-blue-800",
				iconContainer: "from-blue-500 to-indigo-600",
				activeTab: "from-blue-500 to-indigo-600",
				inactiveTab:
					"hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/20",
			},
			emerald: {
				container:
					"from-emerald-50 to-teal-50 dark:from-emerald-950 dark:to-teal-950",
				header: "border-emerald-200 dark:border-emerald-800",
				iconContainer: "from-emerald-500 to-teal-600",
				activeTab: "from-emerald-500 to-teal-600",
				inactiveTab:
					"hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/20",
			},
			orange: {
				container:
					"from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950",
				header: "border-orange-200 dark:border-orange-800",
				iconContainer: "from-orange-500 to-red-600",
				activeTab: "from-orange-500 to-red-600",
				inactiveTab:
					"hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-900/20",
			},
		},
	},
	defaultVariants: {
		themeColor: "green",
	},
});

interface ModuleLayoutProps {
	moduleName: string;
	moduleDescription: string;
	moduleIcon: LucideIcon;
	navigationItems: NavigationItem[];
	themeColor: "green" | "blue" | "emerald" | "orange";
}

export function ModuleLayout({
	moduleName,
	moduleDescription,
	moduleIcon: ModuleIcon,
	navigationItems,
	themeColor,
}: ModuleLayoutProps) {
	const location = useLocation();
	const { container, header, iconContainer, activeTab, inactiveTab } =
		moduleLayoutVariants({ themeColor });

	return (
		<div className={container()}>
			{/* Top Navigation */}
			<div className={header()}>
				<div className="px-6 py-4">
					<div className="flex items-center justify-between mb-4">
						<div className="flex items-center space-x-3">
							<div className={iconContainer()}>
								<ModuleIcon className="w-6 h-6 text-white" />
							</div>
							<div>
								<h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
									{moduleName}
								</h1>
								<p className="text-sm text-slate-600 dark:text-slate-400">
									{moduleDescription}
								</p>
							</div>
						</div>
					</div>

					{/* Navigation Tabs */}
					<NavigationMenu
						className="w-full justify-start max-w-none"
						viewport={false}
					>
						<NavigationMenuList className="space-x-2 overflow-x-auto justify-start">
							{navigationItems.map((item) => {
								const isActive = location.pathname === item.href;
								return (
									<NavigationMenuItem key={item.href}>
										<Link
											to={item.href}
											className={isActive ? activeTab() : inactiveTab()}
										>
											<item.icon className="w-4 h-4" />
											<span>{item.title}</span>
										</Link>
									</NavigationMenuItem>
								);
							})}
						</NavigationMenuList>
					</NavigationMenu>
				</div>
			</div>

			{/* Main Content */}
			<main className="flex-1">
				<Outlet />
			</main>
		</div>
	);
}
