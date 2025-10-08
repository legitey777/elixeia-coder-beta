declare module 'find-yarn-workspace-root' {
	function findWorkspaceRoot(path: string): string | null;
	export = findWorkspaceRoot;
}
