declare module '@octokit/graphql-schema' {
	export interface Repository {
		[key: string]: any;
	}
	export interface RepositoryRuleset {
		[key: string]: any;
	}
	export interface Commit {
		[key: string]: any;
	}
	export type Maybe<T> = T | null | undefined;
	export interface GraphQLSchema {
		[key: string]: any;
	}

	export const schema: GraphQLSchema;
}
