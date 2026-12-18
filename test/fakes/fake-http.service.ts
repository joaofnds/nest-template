import type {
	HTTPService,
	RequestOptions,
} from "../../src/lib/http/http.service";

export class FakeHTTPService implements HTTPService {
	readonly responses: Response[] = [];
	readonly requests: {
		method: "get" | "post" | "put" | "patch" | "delete";
		url: string;
		options?: RequestOptions;
	}[] = [];

	addResponse(response: Response) {
		this.responses.push(response);
	}

	reset() {
		this.responses.length = 0;
		this.requests.length = 0;
	}

	get(url: string, options?: RequestOptions): Promise<Response> {
		this.requests.push({ method: "get", url, options });
		return this.popResponse();
	}

	post(url: string, options?: RequestOptions): Promise<Response> {
		this.requests.push({ method: "post", url, options });
		return this.popResponse();
	}

	patch(url: string, options?: RequestOptions): Promise<Response> {
		this.requests.push({ method: "patch", url, options });
		return this.popResponse();
	}

	put(url: string, options?: RequestOptions): Promise<Response> {
		this.requests.push({ method: "put", url, options });
		return this.popResponse();
	}

	delete(url: string, options?: RequestOptions): Promise<Response> {
		this.requests.push({ method: "delete", url, options });
		return this.popResponse();
	}

	private popResponse(): Promise<Response> {
		const response = this.responses.shift();
		if (response === undefined) {
			return Promise.reject(new Error("No response found for request"));
		}

		return Promise.resolve(response);
	}
}
