/*--------------------------------------------------------------------------------------
 *  Copyright 2025 Glass Devtools, Inc. All rights reserved.
 *  Licensed under the Apache License, Version 2.0. See LICENSE.txt for more information.
 *--------------------------------------------------------------------------------------*/

import React, { useEffect, useState } from 'react';
import * as ReactDOM from 'react-dom/client'
import { _registerServices } from './services.js';


import { ServicesAccessor } from '../../../../../../../editor/browser/editorExtensions.js';

export const mountFnGenerator = (Component: (params: any) => React.ReactNode) => (rootElement: HTMLElement, accessor: ServicesAccessor, props?: any) => {
	console.log('🔍 mountFnGenerator: Starting mount process');
	console.log('🔍 mountFnGenerator: rootElement:', rootElement);
	console.log('🔍 mountFnGenerator: Component:', Component);

	if (typeof document === 'undefined') {
		console.error('index.tsx error: document was undefined')
		return
	}

	console.log('🔍 mountFnGenerator: Registering services');
	const disposables = _registerServices(accessor)

	console.log('🔍 mountFnGenerator: Creating React root');
	const root = ReactDOM.createRoot(rootElement)

	const rerender = (props?: any) => {
		console.log('🔍 mountFnGenerator: Rendering component with props:', props);
		root.render(<Component {...props} />); // tailwind dark theme indicator
		console.log('🔍 mountFnGenerator: Component rendered');
	}
	const dispose = () => {
		console.log('🔍 mountFnGenerator: Disposing');
		root.unmount();
		disposables.forEach(d => d.dispose());
	}

	console.log('🔍 mountFnGenerator: Initial render');
	rerender(props)

	const returnVal = {
		rerender,
		dispose,
	}
	console.log('🔍 mountFnGenerator: Returning mount result:', returnVal);
	return returnVal
}
