import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface AddItemInputProps {
	placeholder: string;
	value: string;
	onChange: (value: string) => void;
	onSubmit: () => void;
	submitLabel?: string;
	isLoading?: boolean;
	minLength?: number;
	themeColor?: string;
}

export function AddItemInput({
	placeholder,
	value,
	onChange,
	onSubmit,
	submitLabel = "Add",
	isLoading = false,
	minLength = 2,
	themeColor = "green",
}: AddItemInputProps) {
	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === "Enter") {
			onSubmit();
		}
	};

	const isDisabled = isLoading || value.trim().length < minLength;

	const buttonColorClasses = {
		green: "bg-green-500 hover:bg-green-600",
		blue: "bg-blue-500 hover:bg-blue-600",
		orange: "bg-orange-500 hover:bg-orange-600",
		red: "bg-red-500 hover:bg-red-600",
	};

	return (
		<div className="flex gap-2 p-4 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
			<Input
				type="text"
				placeholder={placeholder}
				className="flex-1 bg-white"
				value={value}
				onChange={(e) => onChange(e.target.value)}
				onKeyDown={handleKeyDown}
				disabled={isLoading}
			/>
			<Button
				className={cn(
					buttonColorClasses[themeColor as keyof typeof buttonColorClasses] ||
						buttonColorClasses.green,
				)}
				onClick={onSubmit}
				disabled={isDisabled}
			>
				<Plus className="w-4 h-4 mr-2" />
				{submitLabel}
			</Button>
		</div>
	);
}
