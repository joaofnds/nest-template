import { Module } from "@nestjs/common";

import { AppConfig } from "./app.config";
import { ConfigLoader } from "./config-loader";

@Module({
	providers: [
		{
			provide: AppConfig,
			useFactory: () => AppConfig.parse(new ConfigLoader().load()),
		},
	],
	exports: [AppConfig],
})
export class AppConfigModule {}
