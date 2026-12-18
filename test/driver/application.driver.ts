import { Driver } from "./driver";
import { PokeAPIDriver } from "./pokeapi.driver";
import { UserDriver } from "./user.driver";

export class ApplicationDriver extends Driver {
	readonly users: UserDriver;
	readonly pokeapi: PokeAPIDriver;

	constructor(baseURL: URL) {
		super(baseURL);
		this.users = new UserDriver(baseURL);
		this.pokeapi = new PokeAPIDriver(baseURL);
	}

	health() {
		return this.get("/health");
	}
}
