declare module '@jupyterlab/nbformat' {
	export interface NotebookDocument {
		[key: string]: any;
	}
	export interface Cell {
		[key: string]: any;
	}
	export interface Output {
		[key: string]: any;
	}
	export interface ICell {
		[key: string]: any;
	}
	export interface IOutput {
		[key: string]: any;
	}
	export interface IRawCell {
		[key: string]: any;
	}
	export interface IMarkdownCell {
		[key: string]: any;
	}
	export interface ICodeCell {
		[key: string]: any;
	}
	export interface IBaseCell {
		[key: string]: any;
	}
	export interface IExecuteResult {
		[key: string]: any;
	}
	export interface IDisplayData {
		[key: string]: any;
	}
	export interface IDisplayUpdate {
		[key: string]: any;
	}
	export interface IStream {
		[key: string]: any;
	}
	export interface IError {
		[key: string]: any;
	}
	export interface IUnrecognizedOutput {
		[key: string]: any;
	}
	export interface INotebookContent {
		[key: string]: any;
	}
	export interface INotebookMetadata {
		[key: string]: any;
	}
	export interface ICellMetadata {
		[key: string]: any;
	}
	export interface IAttachments {
		[key: string]: any;
	}
	export type OutputType = string;
	export type MultilineString = string | string[];
	export namespace nbformat {
		export type OutputType = string;
		export interface IExecuteResult {
			[key: string]: any;
		}
		export interface IAttachments {
			[key: string]: any;
		}
		export interface ICellMetadata {
			[key: string]: any;
		}
	}
}
