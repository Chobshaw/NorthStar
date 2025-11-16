import {
	closestCenter,
	DndContext,
	type DragEndEvent,
	PointerSensor,
	useSensor,
	useSensors,
} from "@dnd-kit/core";
import {
	arrayMove,
	SortableContext,
	verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import type { ReactNode } from "react";

interface SortableListProps<T> {
	items: T[];
	onReorder: (items: T[], newIndex: number) => void;
	children: ReactNode;
	getItemId: (item: T) => string;
}

export function SortableList<T>({
	items,
	onReorder,
	children,
	getItemId,
}: SortableListProps<T>) {
	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: {
				distance: 8,
			},
		}),
	);

	const handleDragEnd = (event: DragEndEvent) => {
		const { active, over } = event;

		if (!over || active.id === over.id) return;

		const oldIndex = items.findIndex((item) => getItemId(item) === active.id);
		const newIndex = items.findIndex((item) => getItemId(item) === over.id);

		if (oldIndex !== -1 && newIndex !== -1) {
			const reorderedItems = arrayMove(items, oldIndex, newIndex);
			onReorder(reorderedItems, newIndex);
		}
	};

	return (
		<DndContext
			sensors={sensors}
			collisionDetection={closestCenter}
			onDragEnd={handleDragEnd}
		>
			<SortableContext
				items={items.map(getItemId)}
				strategy={verticalListSortingStrategy}
			>
				{children}
			</SortableContext>
		</DndContext>
	);
}
