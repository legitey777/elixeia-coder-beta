/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { IVoidChatService, ChatSession, ChatMessage } from './voidChatService.js';
import { IInstantiationService } from '../../../../platform/instantiation/common/instantiation.js';
import { INotificationService } from '../../../../platform/notification/common/notification.js';
import { ILogService } from '../../../../platform/log/common/log.js';

interface VoidChatInterfaceProps {
	instantiationService: IInstantiationService;
}

export const VoidChatInterface: React.FC<VoidChatInterfaceProps> = ({ instantiationService }) => {
	const [sessions, setSessions] = useState<ChatSession[]>([]);
	const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
	const [inputValue, setInputValue] = useState('');
	const [isLoading, setIsLoading] = useState(false);
	const messagesEndRef = useRef<HTMLDivElement>(null);
	const inputRef = useRef<HTMLTextAreaElement>(null);

	const chatService = instantiationService.invokeFunction(accessor => 
		accessor.get(IVoidChatService)
	);
	const notificationService = instantiationService.invokeFunction(accessor => 
		accessor.get(INotificationService)
	);
	const logService = instantiationService.invokeFunction(accessor => 
		accessor.get(ILogService)
	);

	// Load sessions on mount
	useEffect(() => {
		const loadSessions = () => {
			const allSessions = chatService.getAllSessions();
			setSessions(allSessions);
			if (allSessions.length > 0 && !currentSession) {
				setCurrentSession(allSessions[0]);
			}
		};

		loadSessions();

		// Subscribe to events
		const sessionCreatedDisposable = chatService.onSessionCreated(session => {
			setSessions(prev => [session, ...prev]);
			setCurrentSession(session);
		});

		const sessionDeletedDisposable = chatService.onSessionDeleted(sessionId => {
			setSessions(prev => prev.filter(s => s.id !== sessionId));
			if (currentSession?.id === sessionId) {
				const remaining = sessions.filter(s => s.id !== sessionId);
				setCurrentSession(remaining.length > 0 ? remaining[0] : null);
			}
		});

		const messageAddedDisposable = chatService.onMessageAdded(({ sessionId, message }) => {
			if (currentSession?.id === sessionId) {
				setCurrentSession(prev => {
					if (!prev) return prev;
					return {
						...prev,
						messages: [...prev.messages, message]
					};
				});
			}
		});

		const messageUpdatedDisposable = chatService.onMessageUpdated(({ sessionId, messageId, message }) => {
			if (currentSession?.id === sessionId) {
				setCurrentSession(prev => {
					if (!prev) return prev;
					return {
						...prev,
						messages: prev.messages.map(m => m.id === messageId ? message : m)
					};
				});
			}
		});

		const messageStreamingDisposable = chatService.onMessageStreaming(({ sessionId, messageId, content }) => {
			if (currentSession?.id === sessionId) {
				setCurrentSession(prev => {
					if (!prev) return prev;
					return {
						...prev,
						messages: prev.messages.map(m => 
							m.id === messageId ? { ...m, content } : m
						)
					};
				});
			}
		});

		const errorDisposable = chatService.onError(({ sessionId, error }) => {
			notificationService.notify({
				severity: 'error' as any,
				message: `Erro no chat: ${error}`
			});
		});

		return () => {
			sessionCreatedDisposable.dispose();
			sessionDeletedDisposable.dispose();
			messageAddedDisposable.dispose();
			messageUpdatedDisposable.dispose();
			messageStreamingDisposable.dispose();
			errorDisposable.dispose();
		};
	}, [chatService, currentSession, sessions]);

	// Auto-scroll to bottom when new messages arrive
	useEffect(() => {
		messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [currentSession?.messages]);

	const createNewSession = useCallback(() => {
		const newSession = chatService.createSession();
		setCurrentSession(newSession);
		logService.info('Created new chat session');
	}, [chatService, logService]);

	const deleteSession = useCallback((sessionId: string) => {
		chatService.deleteSession(sessionId);
		logService.info(`Deleted chat session: ${sessionId}`);
	}, [chatService, logService]);

	const sendMessage = useCallback(async () => {
		if (!inputValue.trim() || !currentSession || isLoading) return;

		const message = inputValue.trim();
		setInputValue('');
		setIsLoading(true);

		try {
			await chatService.sendMessage(currentSession.id, message);
		} catch (error) {
			logService.error('Failed to send message:', error);
			notificationService.notify({
				severity: 'error' as any,
				message: `Erro ao enviar mensagem: ${error.message}`
			});
		} finally {
			setIsLoading(false);
		}
	}, [inputValue, currentSession, isLoading, chatService, logService, notificationService]);

	const abortMessage = useCallback(() => {
		if (currentSession) {
			chatService.abortMessage(currentSession.id);
			setIsLoading(false);
		}
	}, [currentSession, chatService]);

	const handleKeyPress = useCallback((e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			sendMessage();
		}
	}, [sendMessage]);

	const formatMessage = (message: ChatMessage) => {
		const lines = message.content.split('\n');
		return lines.map((line, index) => (
			<div key={index}>
				{line}
				{index < lines.length - 1 && <br />}
			</div>
		));
	};

	return (
		<div style={{ 
			display: 'flex', 
			height: '100vh', 
			fontFamily: 'var(--vscode-font-family)',
			backgroundColor: 'var(--vscode-editor-background)',
			color: 'var(--vscode-editor-foreground)'
		}}>
			{/* Sidebar */}
			<div style={{ 
				width: '250px', 
				backgroundColor: 'var(--vscode-sideBar-background)',
				borderRight: '1px solid var(--vscode-sideBar-border)',
				display: 'flex',
				flexDirection: 'column'
			}}>
				<div style={{ 
					padding: '16px', 
					borderBottom: '1px solid var(--vscode-sideBar-border)',
					display: 'flex',
					justifyContent: 'space-between',
					alignItems: 'center'
				}}>
					<h3 style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>
						Void AI Chat
					</h3>
					<button
						onClick={createNewSession}
						style={{
							background: 'var(--vscode-button-background)',
							color: 'var(--vscode-button-foreground)',
							border: 'none',
							borderRadius: '4px',
							padding: '4px 8px',
							cursor: 'pointer',
							fontSize: '12px'
						}}
					>
						Nova
					</button>
				</div>
				
				<div style={{ flex: 1, overflowY: 'auto' }}>
					{sessions.map(session => (
						<div
							key={session.id}
							onClick={() => setCurrentSession(session)}
							style={{
								padding: '12px 16px',
								cursor: 'pointer',
								backgroundColor: currentSession?.id === session.id 
									? 'var(--vscode-list-activeSelectionBackground)' 
									: 'transparent',
								color: currentSession?.id === session.id 
									? 'var(--vscode-list-activeSelectionForeground)' 
									: 'var(--vscode-foreground)',
								borderBottom: '1px solid var(--vscode-sideBar-border)',
								display: 'flex',
								justifyContent: 'space-between',
								alignItems: 'center'
							}}
						>
							<div style={{ flex: 1, minWidth: 0 }}>
								<div style={{ 
									fontSize: '13px', 
									fontWeight: '500',
									overflow: 'hidden',
									textOverflow: 'ellipsis',
									whiteSpace: 'nowrap'
								}}>
									{session.title}
								</div>
								<div style={{ 
									fontSize: '11px', 
									opacity: 0.7,
									marginTop: '2px'
								}}>
									{session.messages.length} mensagens
								</div>
							</div>
							<button
								onClick={(e) => {
									e.stopPropagation();
									deleteSession(session.id);
								}}
								style={{
									background: 'transparent',
									border: 'none',
									color: 'var(--vscode-foreground)',
									cursor: 'pointer',
									padding: '2px',
									fontSize: '12px',
									opacity: 0.7
								}}
							>
								×
							</button>
						</div>
					))}
				</div>
			</div>

			{/* Main Chat Area */}
			<div style={{ 
				flex: 1, 
				display: 'flex', 
				flexDirection: 'column',
				backgroundColor: 'var(--vscode-editor-background)'
			}}>
				{currentSession ? (
					<>
						{/* Messages */}
						<div style={{ 
							flex: 1, 
							overflowY: 'auto', 
							padding: '16px',
							display: 'flex',
							flexDirection: 'column',
							gap: '16px'
						}}>
							{currentSession.messages.map(message => (
								<div
									key={message.id}
									style={{
										display: 'flex',
										flexDirection: 'column',
										alignItems: message.role === 'user' ? 'flex-end' : 'flex-start'
									}}
								>
									<div style={{
										maxWidth: '70%',
										padding: '12px 16px',
										borderRadius: '12px',
										backgroundColor: message.role === 'user' 
											? 'var(--vscode-button-background)' 
											: 'var(--vscode-input-background)',
										color: message.role === 'user' 
											? 'var(--vscode-button-foreground)' 
											: 'var(--vscode-input-foreground)',
										border: message.error 
											? '1px solid var(--vscode-errorForeground)' 
											: 'none',
										position: 'relative'
									}}>
										{message.error && (
											<div style={{
												fontSize: '12px',
												color: 'var(--vscode-errorForeground)',
												marginBottom: '8px',
												fontWeight: '500'
											}}>
												❌ Erro: {message.error}
											</div>
										)}
										<div style={{ fontSize: '14px', lineHeight: '1.4' }}>
											{formatMessage(message)}
										</div>
										{message.isStreaming && (
											<div style={{
												position: 'absolute',
												bottom: '4px',
												right: '8px',
												fontSize: '10px',
												opacity: 0.7
											}}>
												●
											</div>
										)}
									</div>
									<div style={{
										fontSize: '11px',
										opacity: 0.6,
										marginTop: '4px',
										alignSelf: message.role === 'user' ? 'flex-end' : 'flex-start'
									}}>
										{message.timestamp.toLocaleTimeString()}
									</div>
								</div>
							))}
							<div ref={messagesEndRef} />
						</div>

						{/* Input Area */}
						<div style={{ 
							padding: '16px', 
							borderTop: '1px solid var(--vscode-panel-border)',
							backgroundColor: 'var(--vscode-editor-background)'
						}}>
							<div style={{ 
								display: 'flex', 
								gap: '8px', 
								alignItems: 'flex-end'
							}}>
								<textarea
									ref={inputRef}
									value={inputValue}
									onChange={(e) => setInputValue(e.target.value)}
									onKeyPress={handleKeyPress}
									placeholder="Digite sua mensagem... (Enter para enviar, Shift+Enter para nova linha)"
									disabled={isLoading}
									style={{
										flex: 1,
										minHeight: '40px',
										maxHeight: '120px',
										padding: '8px 12px',
										border: '1px solid var(--vscode-input-border)',
										borderRadius: '6px',
										backgroundColor: 'var(--vscode-input-background)',
										color: 'var(--vscode-input-foreground)',
										fontSize: '14px',
										fontFamily: 'inherit',
										resize: 'vertical',
										outline: 'none'
									}}
								/>
								{isLoading ? (
									<button
										onClick={abortMessage}
										style={{
											padding: '8px 16px',
											backgroundColor: 'var(--vscode-button-secondaryBackground)',
											color: 'var(--vscode-button-secondaryForeground)',
											border: 'none',
											borderRadius: '6px',
											cursor: 'pointer',
											fontSize: '14px'
										}}
									>
										Parar
									</button>
								) : (
									<button
										onClick={sendMessage}
										disabled={!inputValue.trim()}
										style={{
											padding: '8px 16px',
											backgroundColor: inputValue.trim() 
												? 'var(--vscode-button-background)' 
												: 'var(--vscode-button-secondaryBackground)',
											color: inputValue.trim() 
												? 'var(--vscode-button-foreground)' 
												: 'var(--vscode-button-secondaryForeground)',
											border: 'none',
											borderRadius: '6px',
											cursor: inputValue.trim() ? 'pointer' : 'not-allowed',
											fontSize: '14px',
											opacity: inputValue.trim() ? 1 : 0.6
										}}
									>
										Enviar
									</button>
								)}
							</div>
						</div>
					</>
				) : (
					<div style={{ 
						flex: 1, 
						display: 'flex', 
						alignItems: 'center', 
						justifyContent: 'center',
						flexDirection: 'column',
						gap: '16px'
					}}>
						<div style={{ fontSize: '18px', opacity: 0.7 }}>
							🚀 Bem-vindo ao Void AI Chat
						</div>
						<div style={{ fontSize: '14px', opacity: 0.6, textAlign: 'center' }}>
							Clique em "Nova" para começar uma conversa
						</div>
						<button
							onClick={createNewSession}
							style={{
								padding: '12px 24px',
								backgroundColor: 'var(--vscode-button-background)',
								color: 'var(--vscode-button-foreground)',
								border: 'none',
								borderRadius: '8px',
								cursor: 'pointer',
								fontSize: '16px',
								fontWeight: '500'
							}}
						>
							Criar Nova Conversa
						</button>
					</div>
				)}
			</div>
		</div>
	);
};
