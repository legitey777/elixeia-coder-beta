/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { LanguageModelCache, getLanguageModelCache } from '../languageModelCache';
import { Stylesheet, LanguageService as CSSLanguageService } from 'vscode-css-languageservice';
import { LanguageMode, Workspace, Color, TextDocument, Position, Range, DocumentContext, Diagnostic } from './languageModes';
import { HTMLDocumentRegions, CSS_STYLE_RULE } from './embeddedSupport';

export function getCSSMode(cssLanguageService: CSSLanguageService, documentRegions: LanguageModelCache<HTMLDocumentRegions>, workspace: Workspace): LanguageMode {
	const embeddedCSSDocuments = getLanguageModelCache<TextDocument>(10, 60, document => documentRegions.get(document).getEmbeddedDocument('css'));
	const cssStylesheets = getLanguageModelCache<Stylesheet>(10, 60, document => cssLanguageService.parseStylesheet(document));

	return {
		getId() {
			return 'css';
		},
		async doValidation(document: TextDocument, settings = workspace.settings) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			return (cssLanguageService.doValidation(embedded, cssStylesheets.get(embedded) as any, settings && settings.css) as Diagnostic[]);
		},
		async doComplete(document: TextDocument, position: Position, _documentContext: DocumentContext, _settings = workspace.settings) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			const stylesheet = cssStylesheets.get(embedded) as any;
			return cssLanguageService.doComplete(embedded as any, position, stylesheet) || { items: [] };
		},
		async doHover(document: TextDocument, position: Position, _settings = workspace.settings) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			return cssLanguageService.doHover(embedded, position, cssStylesheets.get(embedded) as any);
		},
		async findDocumentHighlight(document: TextDocument, position: Position) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			return cssLanguageService.findDocumentHighlights(embedded, position, cssStylesheets.get(embedded) as any);
		},
		async findDocumentSymbols(document: TextDocument) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			return cssLanguageService.findDocumentSymbols(embedded, cssStylesheets.get(embedded) as any).filter(s => s.name !== CSS_STYLE_RULE);
		},
		async findDefinition(document: TextDocument, position: Position) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			return cssLanguageService.findDefinition(embedded, position, cssStylesheets.get(embedded) as any);
		},
		async findReferences(document: TextDocument, position: Position) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			return cssLanguageService.findReferences(embedded, position, cssStylesheets.get(embedded) as any);
		},
		async findDocumentColors(document: TextDocument) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			return cssLanguageService.findDocumentColors(embedded, cssStylesheets.get(embedded) as any);
		},
		async getColorPresentations(document: TextDocument, color: Color, range: Range) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			return cssLanguageService.getColorPresentations(embedded, cssStylesheets.get(embedded) as any, color, range);
		},
		async getFoldingRanges(document: TextDocument) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			return cssLanguageService.getFoldingRanges(embedded, {});
		},
		async getSelectionRange(document: TextDocument, position: Position) {
			const embedded = embeddedCSSDocuments.get(document) as any;
			return cssLanguageService.getSelectionRanges(embedded as any, [position])[0];
		},
		onDocumentRemoved(document: TextDocument) {
			embeddedCSSDocuments.onDocumentRemoved(document);
			cssStylesheets.onDocumentRemoved(document);
		},
		dispose() {
			embeddedCSSDocuments.dispose();
			cssStylesheets.dispose();
		}
	};
}
