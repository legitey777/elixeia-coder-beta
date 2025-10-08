declare module 'request-light' {
	export interface XHROptions {
		type?: string;
		url: string;
		user?: string;
		password?: string;
		headers?: { [key: string]: string };
		timeout?: number;
		followRedirects?: number;
		data?: any;
	}

	export interface XHRRequest {
		(options: XHROptions): Promise<any>;
		configure(options: any): void;
	}

	export const xhr: XHRRequest;
	export function configure(proxy: string, strictSSL: boolean): void;
}
