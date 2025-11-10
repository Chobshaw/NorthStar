import type { LucideIcon } from "lucide-react";
import { tv } from "tailwind-variants";
import { Button } from "@/components/ui/button";

const moduleHeaderVariants = tv({
	slots: {
		title: "font-bold text-slate-900 dark:text-slate-100",
		description: "text-slate-600 dark:text-slate-400 mt-2",
		icon: "",
		button: "bg-gradient-to-r hover:from-opacity-90 hover:to-opacity-90",
	},
	variants: {
		themeColor: {
			green: {
				icon: "text-green-600",
				button:
					"from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700",
			},
			blue: {
				icon: "text-blue-600",
				button:
					"from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700",
			},
			orange: {
				icon: "text-orange-600",
				button:
					"from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700",
			},
			purple: {
				icon: "text-purple-600",
				button:
					"from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700",
			},
			emerald: {
				icon: "text-emerald-600",
				button:
					"from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700",
			},
			slate: {
				icon: "text-slate-600",
				button:
					"from-slate-500 to-slate-600 hover:from-slate-600 hover:to-slate-700",
			},
			red: {
				icon: "text-red-600",
				button: "from-red-500 to-red-600 hover:from-red-600 hover:to-red-700",
			},
		},
		size: {
			default: {
				title: "text-2xl",
				description: "text-base",
				icon: "w-6 h-6",
			},
			large: {
				title: "text-3xl",
				description: "text-lg",
				icon: "w-8 h-8",
			},
		},
	},
	defaultVariants: {
		themeColor: "green",
		size: "default",
	},
});

interface ModuleHeaderProps {
	icon?: LucideIcon;
	title: string;
	description: string;
	buttonText?: string;
	buttonIcon?: LucideIcon;
	onButtonClick?: () => void;
	themeColor:
		| "green"
		| "blue"
		| "orange"
		| "purple"
		| "emerald"
		| "slate"
		| "red";
	size?: "default" | "large";
}

export function ModuleHeader({
	icon: Icon,
	title,
	description,
	buttonText,
	buttonIcon: ButtonIcon,
	onButtonClick,
	themeColor,
	size = "default",
}: ModuleHeaderProps) {
	const {
		title: titleClass,
		description: descriptionClass,
		icon: iconClass,
		button: buttonClass,
	} = moduleHeaderVariants({ themeColor, size });

	return (
		<div className="flex items-center justify-between mb-6">
			<div>
				<h2
					className={Icon ? `${titleClass()} flex items-center` : titleClass()}
				>
					{Icon && <Icon className={`mr-2 ${iconClass()}`} />}
					{title}
				</h2>
				<p className={descriptionClass()}>{description}</p>
			</div>
			{buttonText && (
				<Button onClick={onButtonClick} className={buttonClass()}>
					{ButtonIcon && <ButtonIcon className="w-4 h-4 mr-2" />}
					{buttonText}
				</Button>
			)}
		</div>
	);
}
