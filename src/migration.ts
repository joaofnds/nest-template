import { parseArgs } from "node:util";

import { MikroORM } from "@mikro-orm/core";
import { Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";

import { ORMModule } from "./database/orm";

@Module({ imports: [ORMModule] })
class Migration {}

const usage = `usage: migrate <command>

commands:
  up [-n <migration> | -t <migration>]    apply pending migrations, or only one, or up to one
  down [-n <migration> | -t <migration>]  revert the last migration, or only one, or down to one (0 reverts all)
  check                                   report whether the schema needs a new migration
  create <name>                           create a blank migration`;

async function withORM(f: (orm: MikroORM) => Promise<unknown>) {
	const app = await NestFactory.createApplicationContext(Migration, {
		logger: false,
	});
	const orm = app.get<MikroORM>(MikroORM);

	await f(orm);

	await orm.close();
	await app.close();
}

function migrationTarget(values: { name?: string; to?: string }) {
	if (values.name !== undefined) return values.name;
	if (values.to === "0") return { to: 0 };
	if (values.to !== undefined) return { to: values.to };
	return undefined;
}

const { positionals, values } = parseArgs({
	allowPositionals: true,
	options: {
		name: { type: "string", short: "n" },
		to: { type: "string", short: "t" },
	},
});
const [command, name] = positionals;

if (command === "up") {
	await withORM((orm) => orm.migrator.up(migrationTarget(values)));
} else if (command === "down") {
	await withORM((orm) => orm.migrator.down(migrationTarget(values)));
} else if (command === "check") {
	await withORM(async (orm) =>
		console.log("migration needed?", await orm.migrator.checkSchema()),
	);
} else if (command === "create" && name !== undefined) {
	await withORM((orm) =>
		orm.migrator.create("./src/migrations", true, false, name),
	);
} else {
	console.error(usage);
	process.exit(1);
}
