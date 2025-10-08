// Node.js module declarations for git extension
declare module 'assert' {
	export function ok(value: any, message?: string): void;
	export function strictEqual(actual: any, expected: any, message?: string): void;
	export function deepStrictEqual(actual: any, expected: any, message?: string): void;
	export function throws(fn: () => void, message?: string): void;
	export function doesNotThrow(fn: () => void, message?: string): void;
	export function equal(actual: any, expected: any, message?: string): void;
	export function notEqual(actual: any, expected: any, message?: string): void;
	export default assert;
	function assert(value: any, message?: string): void;
	
	namespace assert {
		function ok(value: any, message?: string): void;
		function strictEqual(actual: any, expected: any, message?: string): void;
		function deepStrictEqual(actual: any, expected: any, message?: string): void;
		function throws(fn: () => void, message?: string): void;
		function doesNotThrow(fn: () => void, message?: string): void;
		function equal(actual: any, expected: any, message?: string): void;
		function notEqual(actual: any, expected: any, message?: string): void;
	}
}

declare module 'child_process' {
	export interface SpawnOptions {
		cwd?: string;
		env?: any;
		stdio?: any;
		[key: string]: any;
	}
	export interface ChildProcess {
		[key: string]: any;
	}
	export function spawn(command: string, args?: string[], options?: SpawnOptions): any;
	export function exec(command: string, callback: (error: any, stdout: any, stderr: any) => void): any;
	export function execSync(command: string): any;
}

declare module 'fs' {
	export function readFileSync(path: string, encoding?: string): string;
	export function writeFileSync(path: string, data: string): void;
	export function existsSync(path: string): boolean;
	export function readFile(path: string, callback: (err: any, data: any) => void): void;
	export function stat(path: string, callback: (err: any, stats: any) => void): void;
	export function realpathSync(path: string): string;
	export function unlinkSync(path: string): void;
	export function renameSync(oldPath: string, newPath: string): void;
	export function accessSync(path: string, mode?: number): void;
	export function exists(path: string, callback: (exists: boolean) => void): void;
	export function createReadStream(path: string): any;
	export function realpath(path: string, callback: (err: any, resolvedPath: any) => void): void;
	export namespace realpath {
		function native(path: string, callback: (err: any, resolvedPath: any) => void): void;
	}
	export const promises: {
		realpath(path: string, options?: any): Promise<string>;
		readdir(path: string, options?: any): Promise<any[]>;
		stat(path: string): Promise<any>;
		access(path: string): Promise<void>;
		readFile(path: string, options?: any): Promise<any>;
		mkdir(path: string, options?: any): Promise<void>;
		unlink(path: string): Promise<void>;
	};
	export const constants: {
		F_OK: number;
		R_OK: number;
		W_OK: number;
		X_OK: number;
	};
	export interface Stats {
		[key: string]: any;
	}
	export interface Dirent {
		[key: string]: any;
	}
}

declare module 'path' {
	export function join(...paths: string[]): string;
	export function resolve(...paths: string[]): string;
	export function dirname(path: string): string;
	export function basename(path: string): string;
	export function isAbsolute(path: string): boolean;
	export function normalize(path: string): string;
	export function relative(from: string, to: string): string;
	export const sep: string;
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
	export interface RequestOptions {
		[key: string]: any;
	}
	export function createServer(requestListener?: (req: IncomingMessage, res: ServerResponse) => void): any;
	export function request(options: RequestOptions, callback?: (res: IncomingMessage) => void): any;
}

declare module 'os' {
	export function tmpdir(): string;
	export function platform(): string;
	export function type(): string;
	export function release(): string;
	export function arch(): string;
	export function homedir(): string;
}

declare module 'crypto' {
	export function randomBytes(size: number): any;
	export function createHash(algorithm: string): any;
	export function createHmac(algorithm: string, key: string): any;
}

declare module 'stream' {
	export interface Readable {
		[key: string]: any;
	}
}

declare module 'byline' {
	export function createLineStream(stream: any, options?: any): any;
	export class LineStream {
		[key: string]: any;
	}
}

declare module 'querystring' {
	export function parse(str: string): any;
}

declare module 'url' {
	export interface UrlWithStringQuery {
		[key: string]: any;
	}
	export function parse(url: string): any;
	export function fileURLToPath(url: string): string;
}

declare module 'which' {
	function which(command: string, options?: any): Promise<string>;
	function which(command: string, callback: (err: Error | null, path: string | null) => void): void;
	function which(command: string, options: any, callback: (err: Error | null, path: string | null) => void): void;
	export = which;
}

declare module 'events' {
	export class EventEmitter {
		on(event: string, listener: (...args: any[]) => void): this;
		once(event: string, listener: (...args: any[]) => void): this;
		removeListener(event: string, listener: (...args: any[]) => void): this;
		[key: string]: any;
	}
}

declare module 'file-type' {
	export function fromBuffer(buffer: any): Promise<any>;
}

declare module 'string_decoder' {
	export class StringDecoder {
		[key: string]: any;
	}
}

declare module 'util' {
	export function promisify(fn: any): any;
	export function format(format: any, ...param: any[]): string;
}

declare module 'picomatch' {
	export function isMatch(str: string, pattern: string, options?: any): boolean;
	export function isMatch(str: string, pattern: string): boolean;
	export interface Matcher {
		(str: string): boolean;
		[key: string]: any;
	}
}

declare module '@joaomoreno/unique-names-generator' {
	export function generateUniqueName(): string;
	export function uniqueNamesGenerator(config: any): string;
	export const adjectives: string[];
	export const animals: string[];
	export const colors: string[];
	export const NumberDictionary: any;
}

// Global types
declare const process: any;
declare const Buffer: any;
declare const __dirname: string;
declare const require: any;
declare const console: any;
declare const setTimeout: (callback: () => void, ms: number) => any;
declare const setInterval: (callback: () => void, ms: number) => any;
declare const clearTimeout: (id: any) => void;

declare namespace NodeJS {
	export interface Timeout {
		[key: string]: any;
	}
}
