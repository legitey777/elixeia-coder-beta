// Test framework type declarations
declare module 'mocha' {
	export function suite(name: string, fn: () => void): void;
	export function test(name: string, fn: () => void | Promise<void>): void;
	export function setup(fn: () => void | Promise<void>): void;
	export function teardown(fn: () => void | Promise<void>): void;
	export function suiteSetup(fn: () => void | Promise<void>): void;
	export function suiteTeardown(fn: () => void | Promise<void>): void;
}
