import { afterAll, beforeAll, describe, expect, it } from "bun:test";

import { TestHarness } from "test/harness/harness";

describe("/health", () => {
	let harness: TestHarness;

	beforeAll(async () => {
		harness = await TestHarness.setup();
	});

	afterAll(async () => {
		await harness.teardown();
	});

	it("/health", async () => {
		const res = await harness.driver.health();

		expect(res).toMatchObject({
			status: 200,
			body: {
				status: "ok",
				info: {
					memory_heap: { status: "up" },
					memory_rss: { status: "up" },
					database: { status: "up" },
					redis: { status: "up" },
				},
			},
		});
	});
});
