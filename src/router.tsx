import { createRouter as createTanStackRouter } from "@tanstack/solid-router"
import { routeTree } from "./routeTree.gen"

import { QueryClient, QueryClientProvider } from "@tanstack/solid-query"

export function getRouter() {
	const queryClient = new QueryClient()

	const router = createTanStackRouter({
		routeTree,

		defaultNotFoundComponent: () => "Not found",
		defaultErrorComponent: (props) => (
			<div class="border border-red-600 text-red-600">
				Error: {props.error.message}
			</div>
		),

		Wrap(props) {
			return (
				<QueryClientProvider client={queryClient}>
					{props.children}
				</QueryClientProvider>
			)
		},
	})

	return router
}

declare module "@tanstack/solid-router" {
	interface Register {
		router: ReturnType<typeof getRouter>
	}
}
