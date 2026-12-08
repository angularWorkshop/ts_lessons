import type { AppEnv } from './types.js';

// TODO: src/index.ts adds two things at runtime: a new method on every array
// and a global configuration object. Describe both inside `declare global`
// so the compiler knows about them. Check types.ts for the shape of the config.

declare global {
}

export {};
