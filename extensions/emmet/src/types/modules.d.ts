// Module type declarations for emmet extension
declare module '@vscode/emmet-helper' {
	export interface EmmetHelper {
		[key: string]: any;
	}
	export function getEmmetHelper(): EmmetHelper;
	export function updateExtensionsPath(path: any, fs: any, rootPaths: any, homeDir: any): Promise<void>;
	export function extractAbbreviation(text: string, position: number): any;
	export function isAbbreviationValid(abbr: string, syntax: string): boolean;
	export function isAbbreviationValid(abbr: string): boolean;
	export function extractAbbreviationFromText(text: string, position: number): any;
	export function doComplete(document: any, position: any, syntax?: string): any;
	export function getExpandOptions(document: any, position: any, syntax?: string): any;
	export function expandAbbreviation(abbr: string, syntax?: string, options?: any): string;
}

declare module 'vscode-languageserver-textdocument' {
	export interface TextDocument {
		[key: string]: any;
	}
	export function createTextDocument(): TextDocument;
	export class Range {
		[key: string]: any;
	}
	export class TextDocument {
		static create(uri: string, languageId: string, version: number, content: string): TextDocument;
	}
}

declare module 'image-size' {
	export interface ImageSize {
		width?: number;
		height?: number;
		type?: string;
	}
	export function imageSize(input: Buffer): ImageSize;
	export function imageSize(input: Buffer, callback: (err: any, result: any) => void): void;
}

declare module 'image-size/dist/types/interface' {
	export interface ImageSizeResult {
		width?: number;
		height?: number;
		type?: string;
	}
	export interface ISizeCalculationResult {
		width?: number;
		height?: number;
		type?: string;
	}
}

declare module '@emmetio/math-expression' {
	export function evaluate(expression: string): number;
	export function extract(expression: string): any;
}
