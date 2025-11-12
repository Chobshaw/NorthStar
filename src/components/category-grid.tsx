import { tv } from "tailwind-variants";

const categoryGridVariants = tv({
	base: "grid gap-6 mb-8",
	variants: {
		columns: {
			1: "grid-cols-1",
			2: "grid-cols-1 md:grid-cols-2",
			3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
			4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
		},
	},
	defaultVariants: {
		columns: 3,
	},
});

interface CategoryGridProps {
	children: React.ReactNode;
	columns?: 1 | 2 | 3 | 4;
	className?: string;
}

export function CategoryGrid({
	children,
	columns = 3,
	className,
}: CategoryGridProps) {
	return (
		<div className={categoryGridVariants({ columns, className })}>
			{children}
		</div>
	);
}
