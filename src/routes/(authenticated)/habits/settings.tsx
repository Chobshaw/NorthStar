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

export const Route = createFileRoute("/(authenticated)/habits/settings")({
	component: HabitsSettingsPage,
});

function HabitsSettingsPage() {
	return (
		<div className="p-6">
			<div className="max-w-4xl mx-auto">
				{/* Header */}
				<ModuleHeader
					icon={Settings}
					title="Habit Settings"
					description="Customize your habit tracking experience"
					themeColor="blue"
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
								Manage how and when you receive habit reminders
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Daily Habit Reminders
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Get reminded to check in on your habits throughout the day
										</p>
									</div>
									<Button variant="outline" size="sm">
										Configure
									</Button>
								</div>

								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Streak Alerts
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Get notified when you're at risk of breaking a streak
										</p>
									</div>
									<Button variant="outline" size="sm">
										Configure
									</Button>
								</div>

								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Weekly Progress Report
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Receive a summary of your habit progress each week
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

					{/* Tracking Settings */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center">
								<Palette className="w-5 h-5 mr-2 text-purple-500" />
								Tracking Preferences
							</CardTitle>
							<CardDescription>
								Customize how you track and view your habits
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Default Habit View
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Choose how habits are displayed by default
										</p>
									</div>
									<Button variant="outline" size="sm">
										List View
									</Button>
								</div>

								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Streak Calculation
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Set how streaks are calculated (strict vs. flexible)
										</p>
									</div>
									<Button variant="outline" size="sm">
										Flexible
									</Button>
								</div>

								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Weekly Start Day
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Choose which day your week starts for analytics
										</p>
									</div>
									<Button variant="outline" size="sm">
										Sunday
									</Button>
								</div>
							</div>
							{/* Future: Tracking settings will be implemented here */}
							{/* <TrackingSettings settings={trackingSettings} onChange={updateSettings} /> */}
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
								Import, export, and manage your habit data
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								<Button
									variant="outline"
									className="flex items-center justify-center py-8"
								>
									<Upload className="w-5 h-5 mr-2" />
									Import Habits
								</Button>

								<Button
									variant="outline"
									className="flex items-center justify-center py-8"
								>
									<Download className="w-5 h-5 mr-2" />
									Export Habits
								</Button>
							</div>
							<div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg">
								<p className="text-sm text-slate-600 dark:text-slate-400">
									<strong>Export formats supported:</strong> CSV, JSON, PDF
								</p>
								<p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
									<strong>Import formats supported:</strong> CSV, JSON,
									Habitica, Streaks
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
											Reset All Streaks
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Reset all habit streaks back to zero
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

								<div className="flex items-center justify-between py-2">
									<div>
										<h4 className="font-medium text-slate-900 dark:text-slate-100">
											Clear All Habit Data
										</h4>
										<p className="text-sm text-slate-600 dark:text-slate-400">
											Permanently delete all habits and tracking data
										</p>
									</div>
									<Button
										variant="outline"
										size="sm"
										className="border-red-200 text-red-600 hover:bg-red-50"
									>
										Clear All
									</Button>
								</div>
							</div>
							{/* Future: Danger zone actions will be implemented here */}
							{/* <DangerZone onReset={handleReset} onClear={handleClear} /> */}
						</CardContent>
					</Card>
				</div>

				{/* Save Changes */}
				<div className="mt-8 flex justify-end space-x-4">
					<Button variant="outline">Cancel</Button>
					<Button className="bg-blue-500 hover:bg-blue-600">
						Save Changes
					</Button>
				</div>
			</div>
		</div>
	);
}
