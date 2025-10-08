// Node.js type declarations
declare module 'assert' {
	export function strictEqual(actual: any, expected: any, message?: string): void;
	export function notStrictEqual(actual: any, expected: any, message?: string): void;
	export function deepStrictEqual(actual: any, expected: any, message?: string): void;
	export function notDeepStrictEqual(actual: any, expected: any, message?: string): void;
	export function equal(actual: any, expected: any, message?: string): void;
	export function notEqual(actual: any, expected: any, message?: string): void;
	export function deepEqual(actual: any, expected: any, message?: string): void;
	export function notDeepEqual(actual: any, expected: any, message?: string): void;
	export function ok(value: any, message?: string): void;
	export function fail(message?: string): void;
	export function throws(fn: () => void, message?: string): void;
	export function doesNotThrow(fn: () => void, message?: string): void;
}

declare module 'crypto' {
	export function randomBytes(size: number): any;
	export function createHash(algorithm: string): any;
	export function createHmac(algorithm: string, key: string): any;
}

declare module 'http' {
	export interface IncomingMessage {
		[key: string]: any;
	}
	export interface ServerResponse {
		[key: string]: any;
	}
	export interface Server {
		[key: string]: any;
	}
	export function createServer(requestListener?: any): Server;
}

declare module 'url' {
	export interface URL {
		[key: string]: any;
	}
	export function parse(url: string): any;
}

declare module 'fs' {
	export function readFileSync(path: string, encoding?: string): string;
	export function writeFileSync(path: string, data: string): void;
	export function existsSync(path: string): boolean;
	export function readFile(path: string, callback: (err: any, data: any) => void): void;
}

declare module 'path' {
	export function join(...paths: string[]): string;
	export function resolve(...paths: string[]): string;
	export function dirname(path: string): string;
	export function basename(path: string): string;
	export function extname(path: string): string;
}
