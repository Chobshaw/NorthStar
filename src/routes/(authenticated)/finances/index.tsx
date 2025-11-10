import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(authenticated)/finances/")({
	component: RouteComponent,
});

function RouteComponent() {
	return <div>Hello "/finances/"!</div>;
}
