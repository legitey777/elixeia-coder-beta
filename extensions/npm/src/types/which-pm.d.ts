declare module 'which-pm' {
	interface PackageManager {
		name: string;
		version: string;
	}
	
	function whichPM(path: string): PackageManager | null;
	export default whichPM;
}
