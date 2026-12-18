import { Inject, Injectable } from "@nestjs/common";
import type { IDService } from "src/lib/id/id.service";
import { UUIDService } from "src/lib/id/uuid.service";

import { UserEmitter } from "./events/user-emitter";
import { MikroUserRepository } from "./persistence/mikro.repository";
import { User } from "./user";
import type { UserRepository } from "./user.repository";

@Injectable()
export class UserService {
	constructor(
		@Inject(MikroUserRepository)
		private readonly repository: UserRepository,
		private readonly emitter: UserEmitter,
		@Inject(UUIDService)
		private readonly ids: IDService,
	) {
		this.emitter.setContext(UserService.name);
	}

	async create(name: string) {
		const user = new User(this.ids.generate(), name);

		await this.repository.persist(user);
		void this.emitter.created(user);

		return user;
	}

	find(id: string) {
		return this.repository.find(id);
	}

	all() {
		return this.repository.findAll();
	}
}
