import { SignIn } from "@clerk/clerk-react";
import { createFileRoute } from "@tanstack/react-router";
import { Loader2, Star } from "lucide-react";

export const Route = createFileRoute("/(auth-pages)/sign-in/")({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
			<div className="h-full lg:flex flex-col items-center justify-center px-4">
				<div className="text-center space-y-4 pt-16">
					<h1 className="font-bold text-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
						Welcome Back!
					</h1>
					<p className="text-base text-slate-600 dark:text-slate-400">
						Sign in or create an account to get back to your dashboard
					</p>
				</div>
				<div className="flex items-center justify-center mt-8">
					<SignIn
						fallback={<Loader2 className="animate-spin text-slate-400" />}
					/>
				</div>
			</div>
			<div className="h-full bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 hidden lg:flex items-center justify-center">
				<div className="size-24 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
					<Star className="w-12 h-12 text-blue-600" />
				</div>
			</div>
		</div>
	);
}
