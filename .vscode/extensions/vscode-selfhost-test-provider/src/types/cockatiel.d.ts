declare module 'cockatiel' {
	export interface BulkheadOptions {
		maxConcurrency: number;
		maxQueue: number;
	}

	export function bulkhead(maxConcurrency: number, maxQueue: number): any;
	export function bulkhead(options: BulkheadOptions): any;
}
