import { Injectable } from "@nestjs/common";
import { HealthIndicatorService } from "@nestjs/terminus";
import { Redis } from "ioredis";

@Injectable()
export class RedisHealthIndicator {
	constructor(
		private readonly redis: Redis,
		private readonly healthIndicator: HealthIndicatorService,
	) {}

	check(key: string) {
		return this.healthIndicator.check(key).attempt(async () => {
			await this.redis.ping();
		});
	}
}
