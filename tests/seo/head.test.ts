import { readFileSync } from 'node:fs';
import { join } from 'node:path';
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
    since vite-ssg 29). When the two sit on different majors, every page's title
    and description silently drop out of the prerendered HTML with no error:
    vite-ssg 28 rendered with @unhead/dom 2, which wrote nothing for an
    @unhead/vue 3 head.

    So the invariant is the major, not the exact version. Patch and minor bumps
    of either package pass; a vite-ssg release that moves unhead to a new major
    fails here until @unhead/vue moves with it. The build's [seo] audit is the
    end-to-end check; this one names the cause.
*/
const major = (version: string) => Number(/\d+/.exec(version)?.[0]);

describe('@unhead/vue', () => {
    it('stays on the major vite-ssg renders heads with', () => {
        const ssgPkg = JSON.parse(
            readFileSync(
                join(import.meta.dirname, '../../node_modules/vite-ssg/package.json'),
                'utf8',
            ),
        );
        const ssgRange: string = ssgPkg.dependencies['@unhead/vue'];

        expect(Number.isFinite(major(ssgRange))).toBe(true);
        expect(major(pkg.dependencies['@unhead/vue'])).toBe(major(ssgRange));
    });
});
