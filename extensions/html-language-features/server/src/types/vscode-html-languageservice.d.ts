declare module 'vscode-html-languageservice' {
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

	export interface ClientCapabilities {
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
		parseHTMLDocument: (document: any) => any;
		doQuoteComplete: (document: any, position: any, stylesheet: any) => any;
		doTagComplete: (document: any, position: any, stylesheet: any) => any;
		findMatchingTagPosition: (document: any, position: any, stylesheet: any) => any;
		findLinkedEditingRanges: (document: any, position: any, stylesheet: any) => any;
		createScanner: (input: string, initialOffset?: number) => any;
		configure: (settings: LanguageSettings) => void;
		setDataProviders: (supportDataProviders: boolean, providers: any) => void;
	}

	export function getLanguageService(options?: LanguageServiceOptions): LanguageService;
	export function getSCSSLanguageService(options?: LanguageServiceOptions): LanguageService;
	export function getLESSLanguageService(options?: LanguageServiceOptions): LanguageService;
	export function newCSSDataProvider(data: any): any;
}