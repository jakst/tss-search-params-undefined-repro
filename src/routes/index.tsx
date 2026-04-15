import { createFileRoute, Link } from "@tanstack/solid-router"

export const Route = createFileRoute("/")({ component: App })

function App() {
	return (
		<main class="p-4">
			<Link to="/layout/page2">👉 To page2</Link>
		</main>
	)
}
