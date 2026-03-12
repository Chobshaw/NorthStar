import { createFileRoute } from "@tanstack/react-router";
import {
	Archive,
	Bell,
	Download,
	Palette,
	Settings,
	Trash2,
	Upload,
} from "lucide-react";
import { ModuleHeader } from "@/components/module-header";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export const Route = createFileRoute("/(authenticated)/tasks/settings")({
	component: TaskSettingsPage,
});

function TaskSettingsPage() {
	return (
		<div className="p-6">
			<div className="max-w-4xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={Settings}
					title="Task Settings"
					description="Customize your task management experience"
					themeColor="green"
				/>

				<div className="space-y-6">
					{/* Notifications Settings */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center">
								<Bell className="w-5 h-5 mr-2 text-blue-500" />
								Notifications
							</CardTitle>
							<CardDescription>
								Manage how and when you receive task notifications
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Due Date Reminders
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Get notified when tasks are approaching their due dates
										</p>
									</div>
									<Button variant="outline" size="sm">
										Configure
									</Button>
								</div>

								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Daily Summary
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Receive a daily summary of your tasks and progress
										</p>
									</div>
									<Button variant="outline" size="sm">
										Configure
									</Button>
								</div>
							</div>
							{/* Future: Actual notification settings will be implemented here */}
							{/* <NotificationSettings settings={notificationSettings} onChange={updateSettings} /> */}
						</CardContent>
					</Card>

					{/* Appearance Settings */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center">
								<Palette className="w-5 h-5 mr-2 text-purple-500" />
								Appearance
							</CardTitle>
							<CardDescription>
								Customize the look and feel of your task interface
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Task List View
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Choose between compact, comfortable, or spacious task
											layouts
										</p>
									</div>
									<Button variant="outline" size="sm">
										Comfortable
									</Button>
								</div>

								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Default Sort Order
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Set how tasks are sorted by default in task lists
										</p>
									</div>
									<Button variant="outline" size="sm">
										Due Date
									</Button>
								</div>
							</div>
							{/* Future: Appearance settings will be implemented here */}
							{/* <AppearanceSettings settings={appearanceSettings} onChange={updateSettings} /> */}
						</CardContent>
					</Card>

					{/* Data Management */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center">
								<Archive className="w-5 h-5 mr-2 text-green-500" />
								Data Management
							</CardTitle>
							<CardDescription>
								Import, export, and manage your task data
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<Button
									variant="outline"
									className="flex items-center justify-center py-8"
								>
									<Upload className="w-5 h-5 mr-2" />
									Import Tasks
								</Button>

								<Button
									variant="outline"
									className="flex items-center justify-center py-8"
								>
									<Download className="w-5 h-5 mr-2" />
									Export Tasks
								</Button>
							</div>
							<div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
								<p className="text-sm text-slate-600 dark:text-slate-400">
									<strong>Export formats supported:</strong> CSV, JSON, PDF
								</p>
								<p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
									<strong>Import formats supported:</strong> CSV, JSON, Todoist,
									Any.do
								</p>
							</div>
							{/* Future: Import/export functionality will be implemented here */}
							{/* <DataManagement onImport={handleImport} onExport={handleExport} /> */}
						</CardContent>
					</Card>

					{/* Danger Zone */}
					<Card className="border-red-200 dark:border-red-800">
						<CardHeader>
							<CardTitle className="flex items-center text-red-600 dark:text-red-400">
								<Trash2 className="w-5 h-5 mr-2" />
								Danger Zone
							</CardTitle>
							<CardDescription>
								Irreversible and destructive actions
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Clear Completed Tasks
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Permanently remove all completed tasks from your account
										</p>
									</div>
									<Button
										variant="outline"
										size="sm"
										className="border-red-200 text-red-600 hover:bg-red-50"
									>
										Clear
									</Button>
								</div>

								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Reset All Settings
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Reset all task settings back to their default values
										</p>
									</div>
									<Button
										variant="outline"
										size="sm"
										className="border-red-200 text-red-600 hover:bg-red-50"
									>
										Reset
									</Button>
								</div>
							</div>
							{/* Future: Danger zone actions will be implemented here */}
							{/* <DangerZone onClear={handleClear} onReset={handleReset} /> */}
						</CardContent>
					</Card>
				</div>

				{/* Save Changes */}
				<div className="mt-8 flex justify-end space-x-4">
					<Button variant="outline">Cancel</Button>
					<Button className="bg-green-500 hover:bg-green-600">
						Save Changes
					</Button>
				</div>
			</div>
		</div>
	);
}
