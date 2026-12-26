import { describe, expect, it } from 'vitest';
import indexHtml from '../../index.html?raw';
import pkg from '../../package.json';

describe('head ownership', () => {
    it('leaves title, description and social tags to unhead', () => {
        expect(indexHtml).not.toMatch(/<title>|name="description"|property="og:|name="twitter:/);
    });
});

/*
    vite-ssg bundles its own entry into the server build, so its createHead()
    resolves to this app's @unhead/vue, while its prerender step renders that
    head with vite-ssg's own copy (transformHtmlTemplate from @unhead/vue/server
    since vite-ssg 29). When the two copies sit on different majors, every
    page's title and description silently drop out of the prerendered HTML
    with no error: vite-ssg 28 rendered with @unhead/dom 2, which wrote nothing
    for an @unhead/vue 3 head. Keep this pin on the version vite-ssg depends on,
    so pnpm resolves one copy, and move both pins together.
*/
describe('@unhead/vue', () => {
    it('stays on the version vite-ssg renders heads with', () => {
        expect(pkg.dependencies['@unhead/vue']).toBe('3.5.5');
        expect(pkg.devDependencies['vite-ssg']).toBe('29.1.0');
    });
});
