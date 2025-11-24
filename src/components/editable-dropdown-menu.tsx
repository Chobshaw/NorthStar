import { ChevronDown, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Item = {
	id: string;
	name: string;
	color: string;
};

interface EditableDropdownMenuProps<T extends Item> {
	items: T[];
	selectedItem: T | null;
	onSelectItem: (item: T | null) => void;
	placeholder: string;
	activeClassName?: string;
	onCreateItem?: (name: string) => void;
	allItemsLabel?: string;
	createItemLabel?: string;
	createPlaceholder?: string;
}

export function EditableDropdownMenu<T extends Item>({
	items,
	selectedItem,
	onSelectItem,
	placeholder,
	activeClassName,
	onCreateItem,
	allItemsLabel = "All Items",
	createItemLabel = "Create New",
	createPlaceholder = "Enter name...",
}: EditableDropdownMenuProps<T>) {
	const [isOpen, setIsOpen] = useState(false);
	const [isCreating, setIsCreating] = useState(false);
	const [newItemName, setNewItemName] = useState("");

	const handleOpenChange = (open: boolean) => {
		setIsOpen(open);
		if (!open) {
			setIsCreating(false);
			setNewItemName("");
		}
	};

	const handleCreateClick = (e: Event) => {
		e.preventDefault();
		setIsCreating(true);
	};

	const handleConfirmCreate = () => {
		if (newItemName.trim().length < 2) return;

		onCreateItem?.(newItemName.trim());

		// Reset state
		setNewItemName("");
		setIsCreating(false);
		setIsOpen(false);
	};

	const handleInputKeyDown = (e: React.KeyboardEvent) => {
		// Prevent DropdownMenu's built-in keyboard navigation from interfering
		e.stopPropagation();

		if (e.key === "Enter") {
			handleConfirmCreate();
		}
	};

	const handleSelectItem = (item: T | null) => {
		onSelectItem(item);
		setIsOpen(false);
	};

	return (
		<DropdownMenu open={isOpen} onOpenChange={handleOpenChange}>
			<DropdownMenuTrigger asChild>
				<Button
					variant={selectedItem ? "default" : "outline"}
					size="sm"
					className={cn(selectedItem && activeClassName)}
				>
					{selectedItem?.name || placeholder}
					<ChevronDown className="ml-1 h-4 w-4" />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="start">
				<DropdownMenuItem onSelect={() => handleSelectItem(null)}>
					{allItemsLabel}
				</DropdownMenuItem>
				<DropdownMenuSeparator />
				{items.map((item) => (
					<DropdownMenuItem
						key={item.id}
						onSelect={() => handleSelectItem(item)}
					>
						{item.name}
					</DropdownMenuItem>
				))}
				{onCreateItem && (
					<>
						<DropdownMenuSeparator />
						{isCreating ? (
							<div className="px-2 py-1.5 flex items-center gap-2">
								<Plus className="h-4 w-4 text-muted-foreground shrink-0" />
								<Input
									type="text"
									placeholder={createPlaceholder}
									value={newItemName}
									onChange={(e) => setNewItemName(e.target.value)}
									onKeyDown={handleInputKeyDown}
									autoFocus
									className="h-7 text-sm border-none shadow-none focus-visible:ring-0 px-0"
								/>
							</div>
						) : (
							<DropdownMenuItem onSelect={handleCreateClick}>
								<Plus className="mr-2 h-4 w-4" />
								{createItemLabel}
							</DropdownMenuItem>
						)}
					</>
				)}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
