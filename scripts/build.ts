import { $, build } from "bun";

await $`rm -rf dist`;

const result = await build({
	entrypoints: ["src/main.ts", "src/migration.ts"],
	outdir: "dist",
	target: "bun",
	format: "esm",
	minify: true,
	packages: "external",
});

if (!result.success) {
	console.log(result.logs[0]);
	process.exit(1);
}

console.log("Built successfully!");
