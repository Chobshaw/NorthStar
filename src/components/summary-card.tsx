import type { LucideIcon } from "lucide-react";
import { tv } from "tailwind-variants";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

const summaryCardVariants = tv({
	slots: {
		card: "group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-l-4",
		icon: "w-8 h-8",
		mainStat: "text-2xl font-bold",
		button: "w-full mt-4",
	},
	variants: {
		themeColor: {
			green: {
				card: "border-l-green-500",
				icon: "text-green-500",
				mainStat: "text-green-600",
				button: "bg-green-500 hover:bg-green-600",
			},
			blue: {
				card: "border-l-blue-500",
				icon: "text-blue-500",
				mainStat: "text-blue-600",
				button: "bg-blue-500 hover:bg-blue-600",
			},
			orange: {
				card: "border-l-orange-500",
				icon: "text-orange-500",
				mainStat: "text-orange-600",
				button: "bg-orange-500 hover:bg-orange-600",
			},
			purple: {
				card: "border-l-purple-500",
				icon: "text-purple-500",
				mainStat: "text-purple-600",
				button: "bg-purple-500 hover:bg-purple-600",
			},
			emerald: {
				card: "border-l-emerald-500",
				icon: "text-emerald-500",
				mainStat: "text-emerald-600",
				button: "bg-emerald-500 hover:bg-emerald-600",
			},
			slate: {
				card: "border-l-slate-500",
				icon: "text-slate-500",
				mainStat: "text-slate-600",
				button: "bg-slate-500 hover:bg-slate-600",
			},
			red: {
				card: "border-l-red-500",
				icon: "text-red-500",
				mainStat: "text-red-600",
				button: "bg-red-500 hover:bg-red-600",
			},
		},
	},
	defaultVariants: {
		themeColor: "green",
	},
});

interface SummaryCardProps {
	title: string;
	description: string;
	icon: LucideIcon;
	mainStat: string | number;
	mainStatLabel: string;
	stats: Array<{
		icon: LucideIcon;
		label: string;
	}>;
	buttonText: string;
	themeColor:
		| "green"
		| "blue"
		| "orange"
		| "purple"
		| "emerald"
		| "slate"
		| "red";
}

export function SummaryCard({
	title,
	description,
	icon: Icon,
	mainStat,
	mainStatLabel,
	stats,
	buttonText,
	themeColor,
}: SummaryCardProps) {
	const {
		card,
		icon,
		mainStat: mainStatClass,
		button,
	} = summaryCardVariants({ themeColor });

	return (
		<Card className={card()}>
			<CardHeader>
				<div className="flex items-center justify-between">
					<Icon className={icon()} />
					<div className="text-right">
						<div className={mainStatClass()}>{mainStat}</div>
						<div className="text-sm text-slate-500">{mainStatLabel}</div>
					</div>
				</div>
				<CardTitle className="text-xl">{title}</CardTitle>
				<CardDescription>{description}</CardDescription>
			</CardHeader>
			<CardContent>
				<div className="space-y-2">
					{stats.map((stat) => (
						<div
							key={stat.label}
							className="flex items-center text-sm text-slate-600 dark:text-slate-300"
						>
							<stat.icon className="w-4 h-4 mr-2" />
							{stat.label}
						</div>
					))}
				</div>
				<Button className={button()}>{buttonText}</Button>
			</CardContent>
		</Card>
	);
}
