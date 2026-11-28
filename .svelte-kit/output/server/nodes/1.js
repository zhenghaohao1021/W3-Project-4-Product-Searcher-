

export const index = 1;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/error.svelte.js')).default;
export const imports = ["_app/immutable/nodes/1.CKB9_AlN.js","_app/immutable/chunks/BaTYLJjy.js","_app/immutable/chunks/D2qn1AlI.js","_app/immutable/chunks/CSgzc91v.js","_app/immutable/chunks/Ba7TFHLV.js","_app/immutable/chunks/C8y5GCGi.js"];
export const stylesheets = [];
export const fonts = [];
