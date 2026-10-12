import type { IDService } from "../../src/lib/id/id.service";

export class FakeIDService implements IDService {
	private next = 1;
	readonly generatedIDs: string[] = [];

	reset() {
		this.next = 1;
		this.generatedIDs.length = 0;
	}

	generate(): string {
		const id = `00000000-0000-4000-8000-${String(this.next++).padStart(12, "0")}`;

		this.generatedIDs.push(id);

		return id;
	}
}
