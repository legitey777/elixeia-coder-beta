declare module 'detect-indent' {
	function detectIndent(str: string): { amount: number; type: string | null; indent: string };
	export = detectIndent;
}
