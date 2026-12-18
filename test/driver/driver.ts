export type DriverResponse = { status: number; body: unknown };

export class Driver {
	constructor(private readonly baseURL: URL) {}

	protected get(path: string) {
		return this.request(path, { method: "GET" });
	}

	protected post(path: string, body: unknown) {
		return this.request(path, {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify(body),
		});
	}

	private async request(
		path: string,
		init: RequestInit,
	): Promise<DriverResponse> {
		const response = await fetch(new URL(path, this.baseURL), init);
		const body: unknown = await response.json();

		return { status: response.status, body };
	}
}
