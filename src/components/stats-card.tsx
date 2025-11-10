import type { LucideIcon } from "lucide-react";
import { tv } from "tailwind-variants";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";

const statsCardVariants = tv({
	slots: {
		card: "border-l-4",
		icon: "w-8 h-8",
		value: "text-2xl font-bold",
	},
	variants: {
		themeColor: {
			green: {
				card: "border-l-green-500",
				icon: "text-green-500",
				value: "text-green-600",
			},
			blue: {
				card: "border-l-blue-500",
				icon: "text-blue-500",
				value: "text-blue-600",
			},
			orange: {
				card: "border-l-orange-500",
				icon: "text-orange-500",
				value: "text-orange-600",
			},
			purple: {
				card: "border-l-purple-500",
				icon: "text-purple-500",
				value: "text-purple-600",
			},
			emerald: {
				card: "border-l-emerald-500",
				icon: "text-emerald-500",
				value: "text-emerald-600",
			},
			slate: {
				card: "border-l-slate-500",
				icon: "text-slate-500",
				value: "text-slate-600",
			},
			red: {
				card: "border-l-red-500",
				icon: "text-red-500",
				value: "text-red-600",
			},
		},
	},
	defaultVariants: {
		themeColor: "green",
	},
});

interface StatsCardProps {
	icon: LucideIcon;
	value: string | number;
	label: string;
	sublabel?: string;
	themeColor:
		| "green"
		| "blue"
		| "orange"
		| "purple"
		| "emerald"
		| "slate"
		| "red";
}

export function StatsCard({
	icon: Icon,
	value,
	label,
	sublabel,
	themeColor,
}: StatsCardProps) {
	const { card, icon, value: valueClass } = statsCardVariants({ themeColor });

	return (
		<Card className={card()}>
			<CardHeader className="pb-3">
				<div className="flex items-center justify-between">
					<Icon className={icon()} />
					<div className="text-right">
						<div className={valueClass()}>{value}</div>
						{sublabel && (
							<div className="text-sm text-slate-500">{sublabel}</div>
						)}
					</div>
				</div>
				{label && <CardTitle className="text-lg">{label}</CardTitle>}
			</CardHeader>
		</Card>
	);
}
