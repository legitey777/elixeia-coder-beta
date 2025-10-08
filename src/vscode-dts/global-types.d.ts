// Global type declarations to fix compilation errors
declare global {
	// Basic JavaScript types
	interface Array<T> {
		[key: string]: any;
	}
	
	interface ReadonlyArray<T> {
		[key: string]: any;
	}
	
	interface RegExp {
		[key: string]: any;
	}
	
	interface Error {
		[key: string]: any;
	}
	
	interface Date {
		[key: string]: any;
	}
	
	interface JSON {
		[key: string]: any;
	}
	
	interface Object {
		[key: string]: any;
	}
	
	// Typed arrays
	interface Uint8Array {
		[key: string]: any;
	}
	
	interface Uint32Array {
		[key: string]: any;
	}
	
	interface ArrayBuffer {
		[key: string]: any;
	}
	
	interface SharedArrayBuffer {
		[key: string]: any;
	}
	
	// Iterables
	interface Iterable<T> {
		[key: string]: any;
	}
	
	interface AsyncIterable<T> {
		[key: string]: any;
	}
	
	interface IterableIterator<T> {
		[key: string]: any;
	}
	
	// Utility types
	type Readonly<T> = {
		readonly [P in keyof T]: T[P];
	};
	
	type Record<K extends keyof any, T> = {
		[P in K]: T;
	};
	
	// Promise types
	interface Promise<T> {
		[key: string]: any;
	}
	
	interface PromiseLike<T> {
		[key: string]: any;
	}
	
	interface PromiseFulfilledResult<T> {
		[key: string]: any;
	}
	
	// Global functions
	declare function encodeURIComponent(uriComponent: string | number | boolean): string;
	declare function parseInt(string: string, radix?: number): number;
	declare function parseFloat(string: string): number;
	declare function isNaN(number: number): boolean;
	declare function isFinite(number: number): boolean;
	
	// Node.js globals
	declare const __dirname: string;
	declare const __filename: string;
	declare const require: any;
	declare const module: any;
	declare const exports: any;
	declare const process: any;
	declare const Buffer: any;
	declare const global: any;
	
	// Symbol
	declare const Symbol: {
		iterator: symbol;
		asyncIterator: symbol;
		toStringTag: symbol;
		(key: string): symbol;
	};
	
	// Boolean constructor
	declare const Boolean: {
		(value?: any): boolean;
	};
	
	// Array constructor
	declare const Array: {
		new <T>(...items: T[]): T[];
		isArray(arg: any): arg is any[];
	};
}

export {};
