import { Injectable } from "@nestjs/common";
import { HealthIndicatorService } from "@nestjs/terminus";
import { Redis } from "ioredis";
import { time } from "src/lib/time";

@Injectable()
export class RedisHealthIndicator {
	constructor(
		private readonly redis: Redis,
		private readonly healthIndicator: HealthIndicatorService,
	) {}

	check(key: string) {
		return this.healthIndicator
			.check(key)
			.attempt(async () => {
				await this.redis.ping();
			})
			.withTimeout(time.Second);
	}
}
