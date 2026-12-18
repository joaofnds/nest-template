import { Module, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { TerminusModule } from "@nestjs/terminus";
import { RedisClient } from "bun";
import { AppConfig } from "src/config/app.config";
import { AppConfigModule } from "src/config/config.module";

import { RedisConfig } from "./config";
import { RedisHealthIndicator } from "./health-indicator";

@Module({
	imports: [AppConfigModule, TerminusModule],
	providers: [
		{
			provide: RedisConfig,
			inject: [AppConfig],
			useFactory: (config: AppConfig) => config.redis,
		},
		{
			provide: RedisClient,
			inject: [RedisConfig],
			useFactory: (config: RedisConfig) => new RedisClient(config.url),
		},
		RedisHealthIndicator,
	],
	exports: [RedisConfig, RedisHealthIndicator],
})
export class RedisModule implements OnModuleInit, OnModuleDestroy {
	constructor(private readonly redis: RedisClient) {}

	async onModuleInit() {
		await this.redis.connect();
	}

	onModuleDestroy() {
		this.redis.close();
	}
}
