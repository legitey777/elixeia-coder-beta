declare module 'vscode-languageserver/browser' {
	export * from 'vscode-languageserver';
	export class BrowserMessageReader {
		[key: string]: any;
	}
	export class BrowserMessageWriter {
		[key: string]: any;
	}
	export interface Disposable {
		dispose(): void;
	}
	export function createConnection(): any;
}
