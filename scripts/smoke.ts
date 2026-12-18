import { spawn } from "bun";
import { time } from "src/lib/time";

const healthURL = "http://localhost:3000/health";
const deadline = Date.now() + 30 * time.Second;

const app = spawn(["bun", "dist/main.js"], {
	stdout: "inherit",
	stderr: "inherit",
});

async function isHealthy() {
	try {
		const response = await fetch(healthURL);
		return response.ok;
	} catch {
		return false;
	}
}

let healthy = false;
while (!healthy && app.exitCode === null && Date.now() < deadline) {
	healthy = await isHealthy();
	if (!healthy) await Bun.sleep(time.Second);
}

app.kill("SIGTERM");

const stopped = await Promise.race([
	app.exited.then(() => true),
	Bun.sleep(10 * time.Second).then(() => false),
]);

if (!stopped) app.kill("SIGKILL");

if (!healthy) {
	console.error(`dist/main.js did not report healthy at ${healthURL}`);
	process.exit(1);
}

if (!stopped) {
	console.error("dist/main.js did not shut down within 10s of SIGTERM");
	process.exit(1);
}

console.log("dist/main.js is healthy");
