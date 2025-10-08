/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { Disposable } from '../../../../base/common/lifecycle.js';
import { createDecorator } from '../../../../platform/instantiation/common/instantiation.js';
import { registerSingleton, InstantiationType } from '../../../../platform/instantiation/common/extensions.js';
import { ILLMMessageService } from '../common/sendLLMMessageService.js';
// import { IChatThreadService } from './chatThreadService.js';
// import { IVoidSettingsService } from '../common/voidSettingsService.js';
import { ILogService } from '../../../../platform/log/common/log.js';
// import { INotificationService } from '../../../../platform/notification/common/notification.js';
// import { IProgressService } from '../../../../platform/progress/common/progress.js';
// import { CancellationToken } from '../../../../base/common/cancellation.js';
import { Event, Emitter } from '../../../../base/common/event.js';
// import { ModelSelection } from '../common/voidSettingsTypes.js';

export const IVoidChatService = createDecorator<IVoidChatService>('voidChatService');

export interface ChatMessage {
	id: string;
	role: 'user' | 'assistant' | 'system';
	content: string;
	timestamp: Date;
	isStreaming?: boolean;
	error?: string;
}

export interface ChatSession {
	id: string;
	messages: ChatMessage[];
	title: string;
	createdAt: Date;
	lastActivity: Date;
}

export interface IVoidChatService {
	readonly _serviceBrand: undefined;

	// Session management
	createSession(): ChatSession;
	getSession(sessionId: string): ChatSession | undefined;
	getAllSessions(): ChatSession[];
	deleteSession(sessionId: string): void;

	// Message handling
	sendMessage(sessionId: string, content: string): Promise<void>;
	abortMessage(sessionId: string): void;

	// Events
	readonly onSessionCreated: Event<ChatSession>;
	readonly onSessionDeleted: Event<string>;
	readonly onMessageAdded: Event<{ sessionId: string; message: ChatMessage }>;
	readonly onMessageUpdated: Event<{ sessionId: string; messageId: string; message: ChatMessage }>;
	readonly onMessageStreaming: Event<{ sessionId: string; messageId: string; content: string }>;
	readonly onError: Event<{ sessionId: string; error: string }>;
}

export class VoidChatService extends Disposable implements IVoidChatService {
	readonly _serviceBrand: undefined;

	private readonly _sessions = new Map<string, ChatSession>();
	private readonly _activeRequests = new Map<string, string>(); // sessionId -> requestId

	// Events
	private readonly _onSessionCreated = this._register(new Emitter<ChatSession>());
	readonly onSessionCreated = this._onSessionCreated.event;

	private readonly _onSessionDeleted = this._register(new Emitter<string>());
	readonly onSessionDeleted = this._onSessionDeleted.event;

	private readonly _onMessageAdded = this._register(new Emitter<{ sessionId: string; message: ChatMessage }>());
	readonly onMessageAdded = this._onMessageAdded.event;

	private readonly _onMessageUpdated = this._register(new Emitter<{ sessionId: string; messageId: string; message: ChatMessage }>());
	readonly onMessageUpdated = this._onMessageUpdated.event;

	private readonly _onMessageStreaming = this._register(new Emitter<{ sessionId: string; messageId: string; content: string }>());
	readonly onMessageStreaming = this._onMessageStreaming.event;

	private readonly _onError = this._register(new Emitter<{ sessionId: string; error: string }>());
	readonly onError = this._onError.event;

	constructor(
		@ILLMMessageService private readonly llmMessageService: ILLMMessageService,
		@ILogService private readonly logService: ILogService
	) {
		super();
		this.logService.info('VoidChatService initialized');
	}

	createSession(): ChatSession {
		const sessionId = this.generateSessionId();
		const session: ChatSession = {
			id: sessionId,
			messages: [],
			title: 'Nova Conversa',
			createdAt: new Date(),
			lastActivity: new Date()
		};

		this._sessions.set(sessionId, session);
		this._onSessionCreated.fire(session);

		this.logService.info(`Created new chat session: ${sessionId}`);
		return session;
	}

	getSession(sessionId: string): ChatSession | undefined {
		return this._sessions.get(sessionId);
	}

	getAllSessions(): ChatSession[] {
		return Array.from(this._sessions.values()).sort((a, b) =>
			b.lastActivity.getTime() - a.lastActivity.getTime()
		);
	}

	deleteSession(sessionId: string): void {
		const session = this._sessions.get(sessionId);
		if (session) {
			// Abort any active request
			const requestId = this._activeRequests.get(sessionId);
			if (requestId) {
				this.llmMessageService.abort(requestId);
				this._activeRequests.delete(sessionId);
			}

			this._sessions.delete(sessionId);
			this._onSessionDeleted.fire(sessionId);

			this.logService.info(`Deleted chat session: ${sessionId}`);
		}
	}

	async sendMessage(sessionId: string, content: string): Promise<void> {
		const session = this._sessions.get(sessionId);
		if (!session) {
			throw new Error(`Session ${sessionId} not found`);
		}

		// Create user message
		const userMessage: ChatMessage = {
			id: this.generateMessageId(),
			role: 'user',
			content,
			timestamp: new Date()
		};

		session.messages.push(userMessage);
		session.lastActivity = new Date();
		this._onMessageAdded.fire({ sessionId, message: userMessage });

		// Create assistant message placeholder
		const assistantMessage: ChatMessage = {
			id: this.generateMessageId(),
			role: 'assistant',
			content: '',
			timestamp: new Date(),
			isStreaming: true
		};

		session.messages.push(assistantMessage);
		this._onMessageAdded.fire({ sessionId, message: assistantMessage });

		try {
			// Get model selection - simplified for now
			// const modelSelection = this.voidSettingsService.state.modelSelection;
			// if (!modelSelection) {
			// 	throw new Error('Nenhum modelo LLM configurado. Configure um modelo nas configurações do Void Editor.');
			// }

			// Convert messages to LLM format - commented out for now
			// const llmMessages = this.convertToLLMMessages(session.messages.slice(0, -1)); // Exclude the placeholder

			// Send to LLM - simplified API call
			const requestId = this.llmMessageService.sendLLMMessage({
				onText: (params: any) => {
					assistantMessage.content += params.fullText || '';
					this._onMessageStreaming.fire({
						sessionId,
						messageId: assistantMessage.id,
						content: assistantMessage.content
					});
				},
				onFinalMessage: (params: any) => {
					assistantMessage.content = params.fullText || assistantMessage.content;
					assistantMessage.isStreaming = false;
					session.lastActivity = new Date();
					this._onMessageUpdated.fire({
						sessionId,
						messageId: assistantMessage.id,
						message: assistantMessage
					});
					this._activeRequests.delete(sessionId);
				},
				onError: (params: any) => {
					assistantMessage.error = params.message || 'Erro desconhecido';
					assistantMessage.isStreaming = false;
					this._onError.fire({ sessionId, error: params.message || 'Erro desconhecido' });
					this._activeRequests.delete(sessionId);
				},
				onAbort: () => {
					assistantMessage.content += '\n\n[Interrompido pelo usuário]';
					assistantMessage.isStreaming = false;
					this._onMessageUpdated.fire({
						sessionId,
						messageId: assistantMessage.id,
						message: assistantMessage
					});
					this._activeRequests.delete(sessionId);
				},
				logging: { loggingName: 'VoidChatService' },
				modelSelection: null,
				modelSelectionOptions: undefined,
				overridesOfModel: undefined
			} as any);

			if (requestId) {
				this._activeRequests.set(sessionId, requestId);
			}

		} catch (error) {
			this.logService.error(`Failed to send message in session ${sessionId}:`, error);
			assistantMessage.error = error.message;
			assistantMessage.isStreaming = false;
			this._onError.fire({ sessionId, error: error.message });
			this._onMessageUpdated.fire({
				sessionId,
				messageId: assistantMessage.id,
				message: assistantMessage
			});
		}
	}

	abortMessage(sessionId: string): void {
		const requestId = this._activeRequests.get(sessionId);
		if (requestId) {
			this.llmMessageService.abort(requestId);
			this._activeRequests.delete(sessionId);
			this.logService.info(`Aborted message in session: ${sessionId}`);
		}
	}

	// private convertToLLMMessages(messages: ChatMessage[]): any[] {
	// 	return messages.map(msg => ({
	// 		role: msg.role,
	// 		content: msg.content
	// 	}));
	// }

	private generateSessionId(): string {
		return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
	}

	private generateMessageId(): string {
		return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
	}
}

registerSingleton(IVoidChatService, VoidChatService, InstantiationType.Eager);
