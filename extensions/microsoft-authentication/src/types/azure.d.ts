// Azure MSAL type declarations
declare module '@azure/msal-node' {
	export interface Configuration {
		[key: string]: any;
	}
	
	export interface PublicClientApplication {
		[key: string]: any;
	}
	
	export interface ConfidentialClientApplication {
		[key: string]: any;
	}
	
	export interface AuthenticationResult {
		[key: string]: any;
	}
	
	export interface AccountInfo {
		[key: string]: any;
	}
	
	export interface SilentFlowRequest {
		[key: string]: any;
	}
	
	export interface AuthorizationCodeRequest {
		[key: string]: any;
	}
	
	export interface RedirectRequest {
		[key: string]: any;
	}
	
	export interface PopupRequest {
		[key: string]: any;
	}
	
	export interface DeviceCodeRequest {
		[key: string]: any;
	}
	
	export interface InteractiveRequest {
		[key: string]: any;
	}
	
	export interface RefreshTokenRequest {
		[key: string]: any;
	}
	
	export interface ClientAuthError {
		[key: string]: any;
	}
	
	export interface ClientAuthErrorCodes {
		[key: string]: any;
	}
	
	export interface ServerError {
		[key: string]: any;
	}
	
	export class ServerError {
		[key: string]: any;
	}
	
	export class ClientAuthErrorCodes {
		static userCanceled: string;
		[key: string]: any;
	}
	
	export interface ILoopbackClient {
		[key: string]: any;
	}
	
	export interface ServerAuthorizationCodeResponse {
		[key: string]: any;
	}
	
	export interface TokenCacheContext {
		[key: string]: any;
	}
	
	export interface TokenCache {
		[key: string]: any;
	}
	
	export interface CachePlugin {
		[key: string]: any;
	}
	
	export interface Logger {
		[key: string]: any;
	}
	
	export interface LogLevel {
		[key: string]: any;
	}
	
	export interface ICachePlugin {
		[key: string]: any;
	}
	
	export interface INetworkModule {
		[key: string]: any;
	}
	
	export interface IPersistence {
		[key: string]: any;
	}
	
	export interface CryptoProvider {
		[key: string]: any;
	}
	
	export class PublicClientApplication {
		constructor(config: Configuration);
		[key: string]: any;
	}
	
	export class ConfidentialClientApplication {
		constructor(config: Configuration);
		[key: string]: any;
	}
	
	export class TokenCache {
		[key: string]: any;
	}
	
	export class LogLevel {
		static Error: any;
		static Warning: any;
		static Info: any;
		static Verbose: any;
		static Trace: any;
		[key: string]: any;
	}
	
	export class CryptoProvider {
		[key: string]: any;
	}
	
	export function createLoggerConfiguration(loggerOptions?: any): Logger;
	export function createPersistence(config: any): IPersistence;
}

declare module '@azure/msal-node-extensions' {
	export interface DataProtectionScope {
		[key: string]: any;
	}
	
	export interface PersistenceOptions {
		[key: string]: any;
	}
	
	export interface NativeBrokerPlugin {
		[key: string]: any;
	}
	
	export class NativeBrokerPlugin {
		[key: string]: any;
	}
	
	export class DataProtectionScope {
		static CurrentUser: any;
		static LocalMachine: any;
		[key: string]: any;
	}
	
	export function createPersistence(config: any): any;
}

declare module '@azure/ms-rest-azure-env' {
	export interface AzureEnvironment {
		[key: string]: any;
	}
	
	export interface EnvironmentParameters {
		[key: string]: any;
	}
	
	export class Environment {
		static get(name: string): AzureEnvironment | undefined;
		static add(name: string, env: AzureEnvironment): void;
		static AzureCloud: AzureEnvironment;
		[key: string]: any;
	}
	
	export function add(name: string, env: AzureEnvironment): void;
	
	export const AzureEnvironment: {
		[key: string]: any;
	};
}
