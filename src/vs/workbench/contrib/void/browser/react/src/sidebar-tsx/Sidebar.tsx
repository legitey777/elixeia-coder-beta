/*--------------------------------------------------------------------------------------
 *  Copyright 2025 Glass Devtools, Inc. All rights reserved.
 *  Licensed under the Apache License, Version 2.0. See LICENSE.txt for more information.
 *--------------------------------------------------------------------------------------*/

import { useIsDark } from '../util/services.js';
// import { SidebarThreadSelector } from './SidebarThreadSelector.js';
// import { SidebarChat } from './SidebarChat.js';

import '../styles.css'
import { SidebarChat } from './SidebarChat.js';
import ErrorBoundary from './ErrorBoundary.js';

export const Sidebar = ({ className }: { className: string }) => {

	return <div
		style={{
			width: '100%',
			height: '100%',
			backgroundColor: '#1e1e1e',
			color: 'white',
			padding: '20px',
			fontFamily: 'Arial, sans-serif'
		}}
	>
		<h1 style={{ color: '#4CAF50', marginBottom: '20px' }}>🚀 Void Chat</h1>
		<p style={{ marginBottom: '10px' }}>✅ Componente React funcionando!</p>
		<p style={{ marginBottom: '10px' }}>✅ Montagem bem-sucedida!</p>
		<div style={{
			backgroundColor: '#2d2d2d',
			padding: '15px',
			borderRadius: '5px',
			marginTop: '20px'
		}}>
			<h3 style={{ color: '#FFC107' }}>Status do Chat:</h3>
			<p>🔧 Em desenvolvimento...</p>
		</div>
	</div>
}

