import type { LucideIcon } from "lucide-react";
import { Settings } from "lucide-react";
import { tv } from "tailwind-variants";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

const groupCardVariants = tv({
	slots: {
		card: "hover:shadow-lg transition-all duration-200 hover:-translate-y-1",
		iconContainer: "p-2 rounded-lg shadow-sm text-white",
		progressBar: "h-2 rounded-full",
	},
	variants: {
		themeColor: {
			green: {
				iconContainer: "bg-green-500",
				progressBar: "bg-green-500",
			},
			blue: {
				iconContainer: "bg-blue-500",
				progressBar: "bg-blue-500",
			},
			orange: {
				iconContainer: "bg-orange-500",
				progressBar: "bg-orange-500",
			},
			purple: {
				iconContainer: "bg-purple-500",
				progressBar: "bg-purple-500",
			},
			emerald: {
				iconContainer: "bg-emerald-500",
				progressBar: "bg-emerald-500",
			},
			slate: {
				iconContainer: "bg-slate-500",
				progressBar: "bg-slate-500",
			},
			red: {
				iconContainer: "bg-red-500",
				progressBar: "bg-red-500",
			},
		},
	},
	defaultVariants: {
		themeColor: "green",
	},
});

interface GroupData {
	id: string;
	name: string;
	description: string;
	icon: LucideIcon;
	themeColor?:
		| "green"
		| "blue"
		| "orange"
		| "purple"
		| "emerald"
		| "slate"
		| "red";
	progressPercent: number;
	progressLabel: string; // e.g., "Progress" or "Success Rate"
	leftBottomText: string; // e.g., "8 completed" or "4 habits"
	rightBottomText: string; // e.g., "12 total" or "Last 30 days"
	actionText: string; // e.g., "View Tasks" or "View Habits"
	actionHref: string;
}

interface GroupSummaryCardProps {
	group: GroupData;
	onSettingsClick?: (groupId: string) => void;
}

export function GroupSummaryCard({
	group,
	onSettingsClick,
}: GroupSummaryCardProps) {
	const { card, iconContainer, progressBar } = groupCardVariants({
		themeColor: group.themeColor || "green",
	});
	const Icon = group.icon;

	return (
		<Card className={card()}>
			<CardHeader>
				<div className="flex items-start justify-between">
					<div className="flex items-center space-x-3">
						<div className={iconContainer()}>
							<Icon className="w-5 h-5" />
						</div>
						<div>
							<CardTitle className="text-lg">{group.name}</CardTitle>
							<CardDescription className="text-sm">
								{group.description}
							</CardDescription>
						</div>
					</div>
					<Button
						variant="ghost"
						size="sm"
						className="opacity-0 group-hover:opacity-100 transition-opacity"
						onClick={() => onSettingsClick?.(group.id)}
					>
						<Settings className="w-4 h-4" />
					</Button>
				</div>
			</CardHeader>
			<CardContent>
				<div className="space-y-3">
					<div className="flex justify-between text-sm">
						<span className="text-slate-600 dark:text-slate-400">
							{group.progressLabel}
						</span>
						<span className="font-medium">{group.progressPercent}%</span>
					</div>
					<div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
						<div
							className={progressBar()}
							style={{ width: `${group.progressPercent}%` }}
						/>
					</div>
					<div className="flex justify-between text-xs text-slate-500">
						<span>{group.leftBottomText}</span>
						<span>{group.rightBottomText}</span>
					</div>
				</div>
				<Button className="w-full mt-4" variant="outline" asChild>
					<a href={group.actionHref}>{group.actionText}</a>
				</Button>
			</CardContent>
		</Card>
	);
}
