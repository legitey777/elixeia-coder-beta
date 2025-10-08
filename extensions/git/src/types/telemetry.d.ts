// Module type declarations for @vscode/extension-telemetry
declare module '@vscode/extension-telemetry' {
	export class TelemetryReporter {
		constructor(key: string);
		sendTelemetryEvent(eventName: string, properties?: { [key: string]: string }, measurements?: { [key: string]: number }): void;
		dispose(): Promise<void>;
		[key: string]: any;
	}
	export function createTelemetryReporter(extensionId: string, extensionVersion: string, key: string): TelemetryReporter;
}
