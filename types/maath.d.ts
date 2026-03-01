// Type shim for maath/easing subpackage.
// The maath/easing package.json is missing a "types" field, so TypeScript
// cannot auto-discover the declarations. This module shim fixes that.
declare module 'maath/easing' {
    export * from 'maath/dist/declarations/src/easing';
}
