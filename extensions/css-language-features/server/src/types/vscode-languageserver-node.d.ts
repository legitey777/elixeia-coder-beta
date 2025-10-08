declare module 'vscode-languageserver/node' {
	export * from 'vscode-languageserver';
	export interface Disposable {
		dispose(): void;
	}
	export function createConnection(): any;
}
