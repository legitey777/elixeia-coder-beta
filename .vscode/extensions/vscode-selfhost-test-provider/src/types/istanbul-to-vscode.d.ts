declare module 'istanbul-to-vscode' {
	export interface CoverageContext {
		apply(task: any, coverageDir: string, options: any): Promise<void>;
	}

	export class IstanbulCoverageContext {
		apply(task: any, coverageDir: string, options: any): Promise<void>;
	}

	export const coverageContext: CoverageContext;
}
