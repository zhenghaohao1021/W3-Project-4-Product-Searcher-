export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([]),
	mimeTypes: {},
	_: {
		client: {start:"_app/immutable/entry/start.C_Rf4SAw.js",app:"_app/immutable/entry/app.BmjfH-hA.js",imports:["_app/immutable/entry/start.C_Rf4SAw.js","_app/immutable/chunks/D2qn1AlI.js","_app/immutable/chunks/Ba7TFHLV.js","_app/immutable/chunks/C8y5GCGi.js","_app/immutable/entry/app.BmjfH-hA.js","_app/immutable/chunks/D2qn1AlI.js","_app/immutable/chunks/CSgzc91v.js","_app/immutable/chunks/BaTYLJjy.js","_app/immutable/chunks/C8y5GCGi.js","_app/immutable/chunks/Cm7j8FyA.js","_app/immutable/chunks/CW4A9Nda.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
