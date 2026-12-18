/**
 * Extracts the tail of a tuple.
 * If you declare `Tail<[A, B, C]>` you will get back `[B, C]`.
 */
export type Tail<T extends unknown[]> = T extends [unknown, ...infer Rest]
	? Rest
	: never;
