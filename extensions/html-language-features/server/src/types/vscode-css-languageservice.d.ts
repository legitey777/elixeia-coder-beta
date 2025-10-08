// Module type declarations for vscode-css-languageservice
declare module 'vscode-css-languageservice' {
	export interface TextDocument {
		uri: string;
		languageId: string;
		version: number;
		getText(): string;
		positionAt(offset: number): any;
		offsetAt(position: any): number;
	}

	export interface LanguageSettings {
		validate?: boolean;
		lint?: any;
		completion?: any;
		hover?: any;
		format?: any;
	}

	export interface Stylesheet {
		[key: string]: any;
	}

	export interface Position {
		line: number;
		character: number;
	}

	export interface DocumentContext {
		resolveReference: (ref: string, base?: string) => string;
	}

	export const FileType: {
		File: number;
		Directory: number;
		SymbolicLink: number;
		Unknown: number;
	};

	export interface ICSSDataProvider {
		[key: string]: any;
	}

	export interface LanguageServiceOptions {
		[key: string]: any;
	}

	export interface LanguageService {
		doValidation: (document: any, stylesheet: any, documentSettings: any) => any[];
		doComplete: (document: any, position: any, stylesheet: any) => any;
		doComplete2: (document: any, position: any, stylesheet: any, context?: any, settings?: any) => any;
		doHover: (document: any, position: any, stylesheet: any) => any;
		findDefinition: (document: any, position: any, stylesheet: any) => any;
		findReferences: (document: any, position: any, stylesheet: any) => any[];
		findDocumentHighlights: (document: any, position: any, stylesheet: any) => any[];
		findDocumentLinks: (document: any, stylesheet: any) => any[];
		findDocumentLinks2: (document: any, stylesheet: any) => any[];
		findDocumentSymbols: (document: any, stylesheet: any) => any[];
		findDocumentSymbols2: (document: any, stylesheet: any) => any[];
		doCodeActions: (document: any, range: any, context: any, stylesheet: any) => any[];
		doRename: (document: any, position: any, newName: string, stylesheet: any) => any;
		format: (document: any, range: any, options: any) => any[];
		parseStylesheet: (document: any) => any;
		getFoldingRanges: (document: any, context: any) => any[];
		getSelectionRanges: (document: any, positions: any[]) => any[];
		findDocumentColors: (document: any, stylesheet: any) => any[];
		getColorPresentations: (document: any, stylesheet: any, color: any, range: any) => any[];
		configure: (settings: LanguageSettings) => void;
		setDataProviders: (supportDataProviders: boolean, providers: any) => void;
	}

	export function getCSSLanguageService(options?: LanguageServiceOptions): LanguageService;
	export function getSCSSLanguageService(options?: LanguageServiceOptions): LanguageService;
	export function getLESSLanguageService(options?: LanguageServiceOptions): LanguageService;
	export function newCSSDataProvider(data: any): ICSSDataProvider;
}
