declare module '@vscode/extension-telemetry' {
	export interface TelemetryReporter {
		sendTelemetryEvent(eventName: string, properties?: { [key: string]: string }, measurements?: { [key: string]: number }): void;
		dispose(): Promise<void>;
	}

	export function createTelemetryReporter(extensionId: string, extensionVersion: string, key: string): TelemetryReporter;
}
