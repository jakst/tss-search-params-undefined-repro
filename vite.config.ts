import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

import { tanstackStart } from "@tanstack/solid-start/plugin/vite"

import solidPlugin from "vite-plugin-solid"

export default defineConfig({
	plugins: [tailwindcss(), tanstackStart(), solidPlugin({ ssr: true })],
})
