// Module type declarations for vscode-languageserver
declare module 'vscode-languageserver' {
	export interface CancellationToken {
		isCancellationRequested: boolean;
		onCancellationRequested: (callback: () => void) => void;
	}

	export interface TextDocumentPositionParams {
		textDocument: any;
		position: any;
	}

	export interface DocumentSymbolParams {
		textDocument: any;
	}

	export interface DocumentDefinitionParams {
		textDocument: any;
		position: any;
	}

	export interface DocumentHighlightParams {
		textDocument: any;
		position: any;
	}

	export interface DocumentLinkParams {
		textDocument: any;
	}

	export interface ReferenceParams {
		textDocument: any;
		position: any;
		context: any;
	}

	export interface CodeActionParams {
		textDocument: any;
		range: any;
		context: any;
	}

	export interface RenameParams {
		textDocument: any;
		position: any;
		newName: string;
	}

	export interface FormattingParams {
		textDocument: any;
		options: any;
	}

	export interface RangeFormattingParams {
		textDocument: any;
		range: any;
		options: any;
	}

	export interface CompletionParams {
		textDocument: any;
		position: any;
	}

	export interface HoverParams {
		textDocument: any;
		position: any;
	}

	export interface SignatureHelpParams {
		textDocument: any;
		position: any;
	}

	export interface DocumentRangeFormattingParams {
		textDocument: any;
		range: any;
		options: any;
	}

	export interface Diagnostic {
		range: any;
		message: string;
		severity?: number;
		source?: string;
	}

	export interface Disposable {
		dispose(): void;
	}

	export interface DocumentDiagnosticParams {
		textDocument: any;
	}

	export interface DocumentDiagnosticReport {
		kind: string;
		items?: Diagnostic[];
	}

	export const DocumentDiagnosticReportKind: {
		Full: string;
		Unchanged: string;
	};

	export interface TextDocuments<T = any> {
		get(uri: string): T | undefined;
		onDidChangeContent: (callback: (event: any) => void) => void;
		onDidClose: (callback: (event: any) => void) => void;
		listen: (connection: Connection) => void;
		all: () => T[];
	}

	export class TextDocument {
		uri: string;
		languageId: string;
		version: number;
		getText(): string;
		positionAt(offset: number): any;
		offsetAt(position: any): number;
		static create(uri: string, languageId: string, version: number, content: string): TextDocument;
		static applyEdits(document: TextDocument, edits: TextEdit[]): string;
	}

	export interface InitializeParams {
		capabilities: any;
		workspaceFolders?: any[];
		initializationOptions?: any;
		rootPath?: string;
	}

	export interface InitializeResult {
		capabilities: ServerCapabilities;
	}

	export interface ServerCapabilities {
		textDocumentSync?: number;
		completionProvider?: any;
		hoverProvider?: boolean;
		definitionProvider?: boolean;
		documentHighlightProvider?: boolean;
		documentLinkProvider?: any;
		referencesProvider?: boolean;
		codeActionProvider?: any;
		documentColorProvider?: boolean;
		colorProvider?: boolean;
		renameProvider?: any;
		foldingRangeProvider?: boolean;
		selectionRangeProvider?: boolean;
		documentRangeFormattingProvider?: boolean;
		documentFormattingProvider?: boolean;
		diagnosticProvider?: any;
	}

	export interface ConfigurationRequest {
		type: any;
	}

	export interface WorkspaceFolder {
		uri: string;
		name: string;
	}

	export const TextDocumentSyncKind: {
		None: number;
		Full: number;
		Incremental: number;
	};

	export class NotificationType<T = any> {
		type: any;
	}

	export interface TextDocumentIdentifier {
		uri: string;
	}

	export class Range {
		constructor(range: { start: any; end: any });
		start: any;
		end: any;
		static create(startLine: number, startCharacter: number, endLine: number, endCharacter: number): Range;
	}

	export class Position {
		line: number;
		character: number;
		static create(line: number, character: number): Position;
	}

	export interface FormattingOptions {
		tabSize: number;
		insertSpaces: boolean;
		insertFinalNewline?: boolean;
	}

	export class TextEdit {
		constructor(edit: { range: Range; newText: string });
		range: Range;
		newText: string;
		static replace(range: Range, newText: string): TextEdit;
		static insert(position: Position, newText: string): TextEdit;
		static is(edit: any): boolean;
	}

	export class RequestType<T, R, E> {
		type: any;
	}

	export class ResponseError<T> {
		constructor(code: number, message: string, data?: T);
		code: number;
		message: string;
		data?: T;
	}

	export const LSPErrorCodes: {
		ParseError: number;
		InvalidRequest: number;
		MethodNotFound: number;
		InvalidParams: number;
		InternalError: number;
		RequestCancelled: number;
	};

	export interface Thenable<T> {
		then<TResult1 = T, TResult2 = never>(
			onfulfilled?: ((value: T) => TResult1 | Thenable<TResult1>) | undefined | null,
			onrejected?: ((reason: any) => TResult2 | Thenable<TResult2>) | undefined | null
		): Thenable<TResult1 | TResult2>;
	}

	export interface SelectionRange {
		range: Range;
		parent?: SelectionRange;
	}

	export interface CompletionItem {
		label: string;
		kind?: number;
		detail?: string;
		documentation?: string;
		sortText?: string;
		filterText?: string;
		insertText?: string;
		textEdit?: TextEdit;
		additionalTextEdits?: TextEdit[];
		command?: any;
		data?: any;
	}

	export interface CompletionList {
		isIncomplete: boolean;
		items: CompletionItem[];
	}

	export interface Definition {
		uri: string;
		range: Range;
	}

	export interface DocumentHighlight {
		range: Range;
		kind?: number;
	}

	export interface DocumentRangeFormattingRequest {
		type: string;
	}

	export interface ConfigurationParams {
		items: any[];
	}

	export interface DidChangeWorkspaceFoldersNotification {
		type: string;
	}

	export interface DocumentColorRequest {
		type: string;
	}

	export interface ColorPresentationRequest {
		type: string;
	}

	export interface RequestType0<R, E> {
		type: string;
	}

	export interface DocumentFormattingRequest {
		type: string;
	}

	export interface Connection {
		onRequest: (method: string, handler: any) => void;
		onNotification: (method: string, handler: any) => void;
		sendRequest: (method: string, params?: any) => Promise<any>;
		sendNotification: (method: string, params?: any) => void;
		onInitialize: (handler: (params: InitializeParams) => InitializeResult) => void;
		onShutdown: (handler: () => void) => void;
		onDidChangeConfiguration: (handler: (change: any) => void) => void;
		onCompletion: (handler: (params: any, token: any) => any) => void;
		onHover: (handler: (params: any, token: any) => any) => void;
		onDocumentSymbol: (handler: (params: any, token: any) => any) => void;
		onDefinition: (handler: (params: any, token: any) => any) => void;
		onDocumentHighlight: (handler: (params: any, token: any) => any) => void;
		onDocumentLinks: (handler: (params: any, token: any) => any) => void;
		onReferences: (handler: (params: any, token: any) => any) => void;
		onCodeAction: (handler: (params: any, token: any) => any) => void;
		onDocumentColor: (handler: (params: any, token: any) => any) => void;
		onColorPresentation: (handler: (params: any, token: any) => any) => void;
		onRenameRequest: (handler: (params: any, token: any) => any) => void;
		onFoldingRanges: (handler: (params: any, token: any) => any) => void;
		onSelectionRanges: (handler: (params: any, token: any) => any) => void;
		onDocumentRangeFormatting: (handler: (params: any, token: any) => any) => void;
		onDocumentFormatting: (handler: (params: any, token: any) => any) => void;
		onCompletionResolve: (handler: (item: any, token: any) => any) => void;
		onSignatureHelp: (handler: (params: any, token: any) => any) => void;
		onLinkedEditingRange: (handler: (params: any, token: any) => any) => void;
		onInitialized: (handler: () => void) => void;
		client: {
			[key: string]: any;
		};
		sendDiagnostics: (params: { uri: string; diagnostics: Diagnostic[] }) => void;
		listen: () => void;
		console: {
			error: (message: string) => void;
			info: (message: string) => void;
			log: (message: string) => void;
		};
		languages: {
			onDidDiagnosticsChange: (handler: (params: any) => void) => void;
			refreshDiagnostics: (handler: () => void) => void;
			onLinkedEditingRange: (handler: (params: any, token: any) => any) => void;
			diagnostics: any;
		};
	}

	export function createConnection(): Connection;
	export function TextDocuments<T = any>(): TextDocuments<T>;
}

declare module 'vscode-languageserver/node' {
	export * from 'vscode-languageserver';
	export interface Disposable {
		dispose(): void;
	}
	export function createConnection(): any;
}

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

declare module 'vscode-languageserver-textdocument' {
	export class TextDocument {
		[key: string]: any;
	}
	export function createTextDocument(): TextDocument;
	export class Range {
		[key: string]: any;
	}
}
