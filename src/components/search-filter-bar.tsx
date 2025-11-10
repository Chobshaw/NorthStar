import { Filter, Search } from "lucide-react";
import { tv } from "tailwind-variants";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const searchFilterVariants = tv({
	slots: {
		filterButton: "border-2 text-700 hover:bg-50",
	},
	variants: {
		themeColor: {
			green: {
				filterButton: "border-green-200 text-green-700 hover:bg-green-50",
			},
			blue: {
				filterButton: "border-blue-200 text-blue-700 hover:bg-blue-50",
			},
			orange: {
				filterButton: "border-orange-200 text-orange-700 hover:bg-orange-50",
			},
			purple: {
				filterButton: "border-purple-200 text-purple-700 hover:bg-purple-50",
			},
			emerald: {
				filterButton: "border-emerald-200 text-emerald-700 hover:bg-emerald-50",
			},
			slate: {
				filterButton: "border-slate-200 text-slate-700 hover:bg-slate-50",
			},
			red: {
				filterButton: "border-red-200 text-red-700 hover:bg-red-50",
			},
		},
	},
	defaultVariants: {
		themeColor: "green",
	},
});

interface SearchFilterBarProps {
	placeholder: string;
	themeColor:
		| "green"
		| "blue"
		| "orange"
		| "purple"
		| "emerald"
		| "slate"
		| "red";
	searchValue?: string;
	onSearchChange?: (value: string) => void;
	onFilterClick?: () => void;
	className?: string;
}

export function SearchFilterBar({
	placeholder,
	themeColor,
	searchValue,
	onSearchChange,
	onFilterClick,
	className,
}: SearchFilterBarProps) {
	const { filterButton } = searchFilterVariants({ themeColor });

	return (
		<Card className={`mb-6 ${className || ""}`}>
			<CardContent className="pt-6">
				<div className="flex gap-4">
					<div className="flex-1 relative">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
						<Input
							placeholder={placeholder}
							className="pl-10"
							value={searchValue}
							onChange={(e) => onSearchChange?.(e.target.value)}
						/>
					</div>
					<Button
						variant="outline"
						className={filterButton()}
						onClick={onFilterClick}
					>
						<Filter className="w-4 h-4 mr-2" />
						Filter
					</Button>
				</div>
			</CardContent>
		</Card>
	);
}
