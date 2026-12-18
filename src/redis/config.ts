import { z } from "zod";

export class RedisConfig {
	static readonly schema = z.object({
		url: z.string().startsWith("redis://").url(),
	});

	constructor(readonly url: string) {}

	static fromPlain(config: z.infer<typeof RedisConfig.schema>) {
		return new RedisConfig(config.url);
	}

	static envOverrides() {
		return { url: process.env.REDIS_URL };
	}
}
