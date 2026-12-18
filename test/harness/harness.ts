import { INestApplication } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { AppModule } from "src/app.module";

import { ApplicationDriver } from "../driver/application.driver";
import { ModuleCustomizer } from "./customizations";
import { DBHarness } from "./db-harness";

type TestHarnessConfig = {
	moduleCustomizers?: ModuleCustomizer[];
};

export class TestHarness {
	constructor(
		readonly app: INestApplication,
		readonly driver: ApplicationDriver,
		readonly db: DBHarness,
	) {}

	static async setup(config?: TestHarnessConfig) {
		const testingModuleBuilder = Test.createTestingModule({
			imports: [AppModule],
		});

		for (const customizer of config?.moduleCustomizers ?? []) {
			customizer(testingModuleBuilder);
		}

		const testingModule = await testingModuleBuilder.compile();
		const app = testingModule.createNestApplication();
		await app.listen(0, "127.0.0.1");

		const driver = new ApplicationDriver(new URL(await app.getUrl()));
		return new TestHarness(app, driver, DBHarness.for(app));
	}

	async teardown() {
		await this.app.close();
	}
}
