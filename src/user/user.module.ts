import { Module } from "@nestjs/common";
import { IDModule } from "src/lib/id/module";

import { UserEventsModule } from "./events/module";
import { UserPersistenceModule } from "./persistence/module";
import { UserService } from "./user.service";

@Module({
	imports: [UserPersistenceModule, UserEventsModule, IDModule],
	providers: [UserService],
	exports: [UserService],
})
export class UserModule {}
