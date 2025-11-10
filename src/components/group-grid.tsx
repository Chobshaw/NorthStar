import { tv } from "tailwind-variants";

const groupGridVariants = tv({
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

interface GroupGridProps {
	children: React.ReactNode;
	columns?: 1 | 2 | 3 | 4;
	className?: string;
}

export function GroupGrid({
	children,
	columns = 3,
	className,
}: GroupGridProps) {
	return (
		<div className={groupGridVariants({ columns, className })}>{children}</div>
	);
}
