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

const categoryCardVariants = tv({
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

interface CategoryData {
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

interface CategorySummaryCardProps {
	category: CategoryData;
	onSettingsClick?: (categoryId: string) => void;
}

export function CategorySummaryCard({
	category,
	onSettingsClick,
}: CategorySummaryCardProps) {
	const { card, iconContainer, progressBar } = categoryCardVariants({
		themeColor: category.themeColor || "green",
	});
	const Icon = category.icon;

	return (
		<Card className={card()}>
			<CardHeader>
				<div className="flex items-start justify-between">
					<div className="flex items-center space-x-3">
						<div className={iconContainer()}>
							<Icon className="w-5 h-5" />
						</div>
						<div>
							<CardTitle className="text-lg">{category.name}</CardTitle>
							<CardDescription className="text-sm">
								{category.description}
							</CardDescription>
						</div>
					</div>
					<Button
						variant="ghost"
						size="sm"
						className="opacity-0 category-hover:opacity-100 transition-opacity"
						onClick={() => onSettingsClick?.(category.id)}
					>
						<Settings className="w-4 h-4" />
					</Button>
				</div>
			</CardHeader>
			<CardContent>
				<div className="space-y-3">
					<div className="flex justify-between text-sm">
						<span className="text-slate-600 dark:text-slate-400">
							{category.progressLabel}
						</span>
						<span className="font-medium">{category.progressPercent}%</span>
					</div>
					<div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
						<div
							className={progressBar()}
							style={{ width: `${category.progressPercent}%` }}
						/>
					</div>
					<div className="flex justify-between text-xs text-slate-500">
						<span>{category.leftBottomText}</span>
						<span>{category.rightBottomText}</span>
					</div>
				</div>
				<Button className="w-full mt-4" variant="outline" asChild>
					<a href={category.actionHref}>{category.actionText}</a>
				</Button>
			</CardContent>
		</Card>
	);
}
