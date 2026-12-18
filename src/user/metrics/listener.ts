import { Injectable } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";
import { Counter } from "@prometheus-io/client";
import { InjectMetric } from "@willsoto/nestjs-prometheus";

import { UserCreatedEvent } from "../events/user-created.event";
import { UserMetric } from "./metrics.enum";

@Injectable()
export class MetricsUserListener {
	constructor(
		@InjectMetric(UserMetric.UsersCreatedTotal)
		private readonly usersCreatedCounter: Counter<string>,
	) {}

	@OnEvent(UserCreatedEvent.EventName)
	onUserCreated() {
		this.usersCreatedCounter.inc();
	}
}
