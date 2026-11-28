

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/layout.svelte.js')).default;
export const imports = ["_app/immutable/nodes/0.Bvzoxg-x.js","_app/immutable/chunks/BaTYLJjy.js","_app/immutable/chunks/D2qn1AlI.js","_app/immutable/chunks/CW4A9Nda.js"];
export const stylesheets = [];
export const fonts = [];
