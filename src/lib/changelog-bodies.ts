// Injected at build time by vite.config.ts (see splitChangeBodies): version → one
// markdown body per change, in the feed's order. Only the changelog page imports
// this module, so the bodies stay out of every other page's bundle.
declare const __CHANGELOG_BODIES__: Record<string, string[]>;

/** The markdown body of a version's change at `index`, or `''` when it has none. */
export function changeBody(version: string, index: number): string {
    return __CHANGELOG_BODIES__[version]?.[index] ?? '';
}
