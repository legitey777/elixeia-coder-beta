/*---------------------------------------------------------------------------------------------
 *  Copyright (c) Microsoft Corporation. All rights reserved.
 *  Licensed under the MIT License. See License.txt in the project root for license information.
 *--------------------------------------------------------------------------------------------*/

import { CustomDataRequestService } from './htmlServer';

export function fetchHTMLDataProviders(dataPaths: string[], requestService: CustomDataRequestService): Promise<any[]> {
	const providers = dataPaths.map(async p => {
		try {
			const content = await requestService.getContent(p);
			return parseHTMLData(p, content);
		} catch (e) {
			return { id: p, version: 1 };
		}
	});

	return Promise.all(providers);
}

function parseHTMLData(id: string, source: string): any {
	let rawData: any;

	try {
		rawData = JSON.parse(source);
	} catch (err) {
		return { id, version: 1 };
	}

	return {
		id,
		version: rawData.version || 1,
		tags: rawData.tags || [],
		globalAttributes: rawData.globalAttributes || [],
		valueSets: rawData.valueSets || []
	};
}

