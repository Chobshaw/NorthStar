import { auth } from "@clerk/tanstack-react-start/server";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { NavBar } from "@/components/nav-bar";
import { SidebarProvider } from "@/components/ui/sidebar";

const authStateFn = createServerFn({ method: "GET" }).handler(async () => {
	const { isAuthenticated, userId } = await auth();

	if (!isAuthenticated) {
		throw redirect({
			to: "/sign-in",
		});
	}

	return { userId };
});

export const Route = createFileRoute("/(authenticated)")({
	component: RouteComponent,
	beforeLoad: async () => await authStateFn(),
	loader: async ({ context }) => {
		return { userId: context.userId };
	},
});

function RouteComponent() {
	return (
		<SidebarProvider>
			<div className="flex h-screen w-full">
				<NavBar />
				<main className="flex-1 h-full overflow-auto">
					<Outlet />
				</main>
			</div>
		</SidebarProvider>
	);
}
