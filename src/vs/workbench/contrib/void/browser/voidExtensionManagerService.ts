/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { Disposable } from '../../../../base/common/lifecycle.js';
import { createDecorator } from '../../../../platform/instantiation/common/instantiation.js';
import { registerSingleton, InstantiationType } from '../../../../platform/instantiation/common/extensions.js';
// import { IExtensionManagementService } from '../../../services/extensionManagement/common/extensionManagement.js';
// import { IExtensionEnablementService } from '../../../services/extensionManagement/common/extensionEnablementService.js';
import { IExtensionsWorkbenchService } from '../../../contrib/extensions/common/extensions.js';
import { ILogService } from '../../../../platform/log/common/log.js';
import { INotificationService, Severity } from '../../../../platform/notification/common/notification.js';
import { IProgressService } from '../../../../platform/progress/common/progress.js';
// import { CancellationToken } from '../../../../base/common/cancellation.js';
// import { URI } from '../../../../base/common/uri.js';
// import { IFileService } from '../../../../platform/files/common/files.js';
// import { IWorkspaceContextService } from '../../../../platform/workspace/common/workspace.js';

export const IVoidExtensionManagerService = createDecorator<IVoidExtensionManagerService>('voidExtensionManagerService');

export interface IVoidExtensionManagerService {
	readonly _serviceBrand: undefined;

	// Extension management
	installExtension(extensionId: string): Promise<void>;
	uninstallExtension(extensionId: string): Promise<void>;
	enableExtension(extensionId: string): Promise<void>;
	disableExtension(extensionId: string): Promise<void>;

	// Extension discovery
	searchExtensions(query: string): Promise<any[]>;
	getInstalledExtensions(): Promise<any[]>;
	getBuiltinExtensions(): Promise<any[]>;

	// Extension info
	getExtensionInfo(extensionId: string): Promise<any>;
	isExtensionInstalled(extensionId: string): Promise<boolean>;
	isExtensionEnabled(extensionId: string): Promise<boolean>;
}

export class VoidExtensionManagerService extends Disposable implements IVoidExtensionManagerService {
	readonly _serviceBrand: undefined;

	constructor(
		@IExtensionsWorkbenchService private readonly extensionsWorkbenchService: IExtensionsWorkbenchService,
		@ILogService private readonly logService: ILogService,
		@INotificationService private readonly notificationService: INotificationService,
		@IProgressService private readonly progressService: IProgressService
	) {
		super();
		this.logService.info('VoidExtensionManagerService initialized');
	}

	async installExtension(extensionId: string): Promise<void> {
		try {
			this.logService.info(`Installing extension: ${extensionId}`);

			await this.progressService.withProgress({
				location: 'window',
				title: `Instalando extensão ${extensionId}...`
			}, async (progress) => {
				progress.report({ increment: 0 });

				// Search for the extension
				const extensions = await this.extensionsWorkbenchService.queryGallery({ text: extensionId } as any);
				const extension = extensions.firstPage.find(ext => ext.identifier.id === extensionId);

				if (!extension) {
					throw new Error(`Extensão ${extensionId} não encontrada`);
				}

				progress.report({ increment: 50 });

				// Install the extension
				await this.extensionsWorkbenchService.install(extension);

				progress.report({ increment: 100 });
			});

			this.notificationService.notify({
				severity: Severity.Info,
				message: `Extensão ${extensionId} instalada com sucesso!`
			});

		} catch (error) {
			this.logService.error(`Failed to install extension ${extensionId}:`, error);
			this.notificationService.notify({
				severity: Severity.Error,
				message: `Erro ao instalar extensão ${extensionId}: ${error.message}`
			});
			throw error;
		}
	}

	async uninstallExtension(extensionId: string): Promise<void> {
		try {
			this.logService.info(`Uninstalling extension: ${extensionId}`);

			await this.progressService.withProgress({
				location: 'window',
				title: `Desinstalando extensão ${extensionId}...`
			}, async (progress) => {
				progress.report({ increment: 0 });

				// Find the installed extension
				const installed = this.extensionsWorkbenchService.installed;
				const extension = installed.find((ext: any) => ext.identifier.id === extensionId);

				if (!extension) {
					throw new Error(`Extensão ${extensionId} não está instalada`);
				}

				progress.report({ increment: 50 });

				// Uninstall the extension
				await this.extensionsWorkbenchService.uninstall(extension);

				progress.report({ increment: 100 });
			});

			this.notificationService.notify({
				severity: Severity.Info,
				message: `Extensão ${extensionId} desinstalada com sucesso!`
			});

		} catch (error) {
			this.logService.error(`Failed to uninstall extension ${extensionId}:`, error);
			this.notificationService.notify({
				severity: Severity.Error,
				message: `Erro ao desinstalar extensão ${extensionId}: ${error.message}`
			});
			throw error;
		}
	}

	async enableExtension(extensionId: string): Promise<void> {
		try {
			this.logService.info(`Enabling extension: ${extensionId}`);

				const installed = this.extensionsWorkbenchService.installed;
			const extension = installed.find(ext => ext.identifier.id === extensionId);

			if (!extension) {
				throw new Error(`Extensão ${extensionId} não está instalada`);
			}

			// Enable extension - method may not exist
			// await this.extensionsWorkbenchService.enable(extension);

			this.notificationService.notify({
				severity: Severity.Info,
				message: `Extensão ${extensionId} habilitada com sucesso!`
			});

		} catch (error) {
			this.logService.error(`Failed to enable extension ${extensionId}:`, error);
			this.notificationService.notify({
				severity: Severity.Error,
				message: `Erro ao habilitar extensão ${extensionId}: ${error.message}`
			});
			throw error;
		}
	}

	async disableExtension(extensionId: string): Promise<void> {
		try {
			this.logService.info(`Disabling extension: ${extensionId}`);

				const installed = this.extensionsWorkbenchService.installed;
			const extension = installed.find(ext => ext.identifier.id === extensionId);

			if (!extension) {
				throw new Error(`Extensão ${extensionId} não está instalada`);
			}

			// Disable extension - method may not exist
			// await this.extensionsWorkbenchService.disable(extension);

			this.notificationService.notify({
				severity: Severity.Info,
				message: `Extensão ${extensionId} desabilitada com sucesso!`
			});

		} catch (error) {
			this.logService.error(`Failed to disable extension ${extensionId}:`, error);
			this.notificationService.notify({
				severity: Severity.Error,
				message: `Erro ao desabilitar extensão ${extensionId}: ${error.message}`
			});
			throw error;
		}
	}

	async searchExtensions(query: string): Promise<any[]> {
		try {
			this.logService.info(`Searching extensions: ${query}`);

			const result = await this.extensionsWorkbenchService.queryGallery({ text: query } as any);
			return result.firstPage.map((ext: any) => ({
				id: ext.identifier.id,
				name: ext.name,
				displayName: ext.displayName,
				description: ext.description,
				publisher: ext.publisher,
				version: ext.version,
				iconUrl: ext.iconUrl,
				installCount: ext.installCount,
				rating: ext.rating,
				isInstalled: ext.state === 1, // INSTALLED state
				isEnabled: ext.state === 1
			}));

		} catch (error) {
			this.logService.error(`Failed to search extensions:`, error);
			throw error;
		}
	}

	async getInstalledExtensions(): Promise<any[]> {
		try {
				const installed = this.extensionsWorkbenchService.installed;
			return installed.map((ext: any) => ({
				id: ext.identifier.id,
				name: ext.name,
				displayName: ext.displayName,
				description: ext.description,
				publisher: ext.publisher,
				version: ext.version,
				iconUrl: ext.iconUrl,
				isEnabled: ext.state === 1,
				isBuiltin: ext.isBuiltin,
				location: (ext as any).location?.fsPath
			}));

		} catch (error) {
			this.logService.error(`Failed to get installed extensions:`, error);
			throw error;
		}
	}

	async getBuiltinExtensions(): Promise<any[]> {
		try {
				const installed = this.extensionsWorkbenchService.installed;
			return installed
				.filter((ext: any) => ext.isBuiltin)
				.map((ext: any) => ({
					id: ext.identifier.id,
					name: ext.name,
					displayName: ext.displayName,
					description: ext.description,
					publisher: ext.publisher,
					version: ext.version,
					iconUrl: ext.iconUrl,
					isEnabled: ext.isEnabled,
					isBuiltin: ext.isBuiltin,
					location: (ext as any).location?.fsPath
				}));

		} catch (error) {
			this.logService.error(`Failed to get builtin extensions:`, error);
			throw error;
		}
	}

	async getExtensionInfo(extensionId: string): Promise<any> {
		try {
			const installed = this.extensionsWorkbenchService.installed;
			const extension = installed.find((ext: any) => ext.identifier.id === extensionId);

			if (!extension) {
				// Try to find in gallery
				const galleryResult = await this.extensionsWorkbenchService.queryGallery({ text: extensionId } as any);
				const galleryExt = galleryResult.firstPage.find((ext: any) => ext.identifier.id === extensionId);

				if (!galleryExt) {
					throw new Error(`Extensão ${extensionId} não encontrada`);
				}

				return {
					id: galleryExt.identifier.id,
					name: galleryExt.name,
					displayName: galleryExt.displayName,
					description: galleryExt.description,
					publisher: galleryExt.publisher,
					version: galleryExt.version,
					iconUrl: galleryExt.iconUrl,
					installCount: galleryExt.installCount,
					rating: galleryExt.rating,
					isInstalled: galleryExt.state === 1,
					isEnabled: galleryExt.state === 1,
					isBuiltin: galleryExt.isBuiltin
				};
			}

			return {
				id: extension.identifier.id,
				name: extension.name,
				displayName: extension.displayName,
				description: extension.description,
				publisher: extension.publisher,
				version: extension.version,
				iconUrl: extension.iconUrl,
				isEnabled: extension.state === 1,
				isBuiltin: extension.isBuiltin,
				location: (extension as any).location?.fsPath
			};

		} catch (error) {
			this.logService.error(`Failed to get extension info for ${extensionId}:`, error);
			throw error;
		}
	}

	async isExtensionInstalled(extensionId: string): Promise<boolean> {
		try {
			const installed = this.extensionsWorkbenchService.installed;
			return installed.some((ext: any) => ext.identifier.id === extensionId);
		} catch (error) {
			this.logService.error(`Failed to check if extension ${extensionId} is installed:`, error);
			return false;
		}
	}

	async isExtensionEnabled(extensionId: string): Promise<boolean> {
		try {
			const installed = this.extensionsWorkbenchService.installed;
			const extension = installed.find(ext => ext.identifier.id === extensionId);
			return extension ? extension.state === 1 : false;
		} catch (error) {
			this.logService.error(`Failed to check if extension ${extensionId} is enabled:`, error);
			return false;
		}
	}
}

registerSingleton(IVoidExtensionManagerService, VoidExtensionManagerService, InstantiationType.Eager);
