import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Job } from "bullmq";
import { PinoLogger } from "nestjs-pino";

import { UserCreatedEvent } from "../events/user-created.event";
import { UserCreatedQueue } from "../queue/user-created.queue";

@Processor(UserCreatedQueue.QueueName)
export class UserCreatedWorker extends WorkerHost {
	constructor(private readonly logger: PinoLogger) {
		super();
		this.logger.setContext(UserCreatedWorker.name);
	}

	process(job: Job<UserCreatedEvent>): Promise<void> {
		this.logger.info(job.data, "🎉🎉🎉🎉🎉🎉 user created 🎉🎉🎉🎉🎉🎉🎉");

		return Promise.resolve();
	}
}
