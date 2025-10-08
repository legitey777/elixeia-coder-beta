// Telemetry type declarations for microsoft-authentication
declare module '@vscode/extension-telemetry' {
	export interface TelemetryReporter {
		sendTelemetryEvent(eventName: string, properties?: { [key: string]: string }, measurements?: { [key: string]: number }): void;
		dispose(): Promise<void>;
	}
	
	export interface TelemetryEventProperties {
		[key: string]: string;
	}
	
	export class TelemetryReporter {
		constructor(key: string);
		[key: string]: any;
	}
	
	export function createTelemetryReporter(extensionId: string, extensionVersion: string, key: string): TelemetryReporter;
}

declare module 'vscode-tas-client' {
	export interface TASClient {
		[key: string]: any;
	}
	export function getTASClient(): TASClient;
	export function getExperimentationService(): any;
	export interface IExperimentationService {
		[key: string]: any;
	}
	export interface IExperimentationTelemetry {
		[key: string]: any;
	}
	export interface TargetPopulation {
		[key: string]: any;
	}
}
