import { describe, expect, it } from "bun:test";
import { randomUUID } from "node:crypto";

import { Queue } from "bullmq";

import { UserCreatedEvent } from "../events/user-created.event";
import { User } from "../user";
import { QueueUserListener } from "./listener";
import { UserCreatedQueue } from "./user-created.queue";

describe(QueueUserListener, () => {
	it("passes a scheduling failure back to the event emitter", async () => {
		const unreachableQueue = {
			add: () => Promise.reject(new Error("redis unreachable")),
		};
		const listener = new QueueUserListener(
			new UserCreatedQueue(
				unreachableQueue as unknown as Queue<UserCreatedEvent>,
			),
		);
		const event = new UserCreatedEvent(
			"QueueUserListenerTest",
			new User(randomUUID(), "test"),
		);

		const scheduling = listener.onUserCreated(event);

		await expect(scheduling).rejects.toThrow("redis unreachable");
	});
});
