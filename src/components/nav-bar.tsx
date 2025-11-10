import { Link } from "@tanstack/react-router";
import {
	CheckCircle,
	DollarSign,
	Dumbbell,
	Home,
	Settings,
	Star,
	TrendingUp,
} from "lucide-react";
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarRail,
	SidebarSeparator,
	useSidebar,
} from "@/components/ui/sidebar";
import UserIcon from "@/integrations/clerk/user-icon";

const items = [
	{
		title: "Tasks",
		url: "/tasks",
		icon: CheckCircle,
		color: "text-green-500",
		border: "border-l-green-500",
	},
	{
		title: "Habits",
		url: "/habits",
		icon: TrendingUp,
		color: "text-blue-500",
		border: "border-l-blue-500",
	},
	{
		title: "Finances",
		url: "/finances",
		icon: DollarSign,
		color: "text-emerald-500",
		border: "border-l-emerald-500",
	},
	{
		title: "Workouts",
		url: "/workouts",
		icon: Dumbbell,
		color: "text-orange-500",
		border: "border-l-orange-500",
	},
];

export function NavBar() {
	const { open } = useSidebar();
	return (
		<Sidebar
			collapsible="icon"
			className="bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-r border-slate-200 dark:border-slate-700"
		>
			<SidebarHeader className="flex flex-row items-center pb-4">
				<div className="size-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
					<Star className="w-4 h-4 text-white" />
				</div>
				{open && (
					<span className="font-bold text-lg bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
						NorthStar
					</span>
				)}
			</SidebarHeader>
			<SidebarContent>
				<SidebarSeparator className="bg-slate-200 dark:bg-slate-700" />
				<SidebarGroup>
					<SidebarGroupContent>
						<SidebarMenu>
							<SidebarMenuItem key={"Home"}>
								<SidebarMenuButton
									asChild
									className="hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
								>
									<Link to={"/"}>
										<Home className="text-slate-600 dark:text-slate-400" />
										<span>Home</span>
									</Link>
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
				<SidebarSeparator className="bg-slate-200 dark:bg-slate-700" />
				<SidebarGroup>
					<SidebarGroupLabel className="text-slate-600 dark:text-slate-400 font-semibold">
						Modules
					</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>
							{items.map((item) => (
								<SidebarMenuItem key={item.title}>
									<SidebarMenuButton
										asChild
										className={`hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 border-l-2 border-l-transparent hover:${item.border} group`}
									>
										<Link to={item.url}>
											<item.icon
												className={`${item.color} group-hover:scale-110 transition-transform duration-200`}
											/>
											<span className="group-hover:font-medium transition-all duration-200">
												{item.title}
											</span>
										</Link>
									</SidebarMenuButton>
								</SidebarMenuItem>
							))}
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
				<SidebarSeparator className="bg-slate-200 dark:bg-slate-700" />
			</SidebarContent>
			<SidebarFooter>
				<SidebarSeparator className="bg-slate-200 dark:bg-slate-700" />
				<SidebarMenu>
					<SidebarMenuItem key={"Settings"}>
						<SidebarMenuButton
							asChild
							className="hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
						>
							<Link to="/settings">
								<Settings className="text-slate-600 dark:text-slate-400" />
								<span>Settings</span>
							</Link>
						</SidebarMenuButton>
					</SidebarMenuItem>
					<SidebarMenuItem
						key={"Profile"}
						className="flex items-center gap-x-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md px-2 py-1 transition-colors"
					>
						<UserIcon />
						{open && <span>Profile</span>}
					</SidebarMenuItem>
				</SidebarMenu>
				<div className="px-1 py-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
					{open && "Version "}0.1.0
				</div>
			</SidebarFooter>
			<SidebarRail />
		</Sidebar>
	);
}
