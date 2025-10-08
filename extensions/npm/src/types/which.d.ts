declare module 'which' {
	function which(command: string, options?: any): Promise<string>;
	function which(command: string, callback: (err: Error | null, path: string | null) => void): void;
	function which(command: string, options: any, callback: (err: Error | null, path: string | null) => void): void;
	
	namespace which {
		function sync(command: string, options?: any): string;
	}
	
	export = which;
}
