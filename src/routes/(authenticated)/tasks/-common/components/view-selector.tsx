import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ViewOption<T extends string> {
	value: T;
	label: string;
}

interface ViewSelectorProps<T extends string> {
	views: ViewOption<T>[];
	currentView: T;
	onViewChange: (view: T) => void;
	themeColor?: string;
}

export function ViewSelector<T extends string>({
	views,
	currentView,
	onViewChange,
	themeColor = "green",
}: ViewSelectorProps<T>) {
	const colorClasses = {
		green: "bg-green-500 hover:bg-green-600",
		blue: "bg-blue-500 hover:bg-blue-600",
		orange: "bg-orange-500 hover:bg-orange-600",
		red: "bg-red-500 hover:bg-red-600",
	};

	const activeClass =
		colorClasses[themeColor as keyof typeof colorClasses] || colorClasses.green;

	return (
		<div className="flex items-center gap-2">
			{views.map((view) => (
				<Button
					key={view.value}
					variant={currentView === view.value ? "default" : "outline"}
					size="sm"
					onClick={() => onViewChange(view.value)}
					className={cn(currentView === view.value && activeClass)}
				>
					{view.label}
				</Button>
			))}
		</div>
	);
}
