import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import {
    changelogWindow,
    splitChangeBodies,
    type ChangelogWindow,
} from './src/lib/changelog-window.ts';
import { auditPages, buildSitemap, type RenderedPage } from './src/lib/seo.ts';

const BUNDLE_STATS_URL = 'https://unpkg.com/@templatical/editor/dist/bundle-stats.json';

async function fetchBundleSize(): Promise<string | null> {
    try {
        const res = await fetch(BUNDLE_STATS_URL, { signal: AbortSignal.timeout(10_000) });
        if (!res.ok) return null;
        const data = (await res.json()) as {
            initialGzipBytes?: number;
            lazyGzipBytes?: number;
        };
        if (typeof data.initialGzipBytes !== 'number') return null;
        const initial = `${Math.round(data.initialGzipBytes / 1024)} kB`;
        if (typeof data.lazyGzipBytes === 'number' && data.lazyGzipBytes > 0) {
            const lazy = `${Math.round(data.lazyGzipBytes / 1024)} kB`;
            return `${initial} initial · ${lazy} lazy`;
        }
        return `${initial} gzipped`;
    } catch (err) {
        console.warn('[bundle-size] fetch failed:', (err as Error).message);
        return null;
    }
}

// Generated in the SDK repo by apps/docs/scripts/build-changelog.mjs and committed
// there, so it is current the moment a release lands on main — read from the repo
// rather than docs.templatical.com, whose deploy races this site's rebuild.
const CHANGELOG_URL =
    'https://raw.githubusercontent.com/templatical/sdk/main/apps/docs/public/changelog.json';

/**
 * Versions rendered here, counted within the current major (see changelogWindow);
 * the docs changelog and its per-major archive pages hold every release.
 */
const CHANGELOG_VERSIONS = 20;

interface ChangelogChange {
    hash: string;
    level: string;
    title: string;
    packages: string[];
    body?: string;
}

interface ChangelogVersion {
    version: string;
    date: string | null;
    changes: ChangelogChange[];
}

/**
 * Reads the changelog JSON, preferring `CHANGELOG_JSON` when set — a URL or a local
 * path, so the page can be developed against a sibling SDK checkout before a release
 * has published the file.
 */
async function readChangelogSource(): Promise<string | null> {
    const override = process.env.CHANGELOG_JSON;
    if (override && !/^https?:\/\//.test(override)) {
        return readFile(override, 'utf8');
    }
    const res = await fetch(override || CHANGELOG_URL, {
        signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
        console.warn(`[changelog] ${res.status} from ${override || CHANGELOG_URL}`);
        return null;
    }
    return res.text();
}

async function fetchChangelog(): Promise<
    (ChangelogWindow<ChangelogVersion> & { bodies: Record<string, string[]> }) | null
> {
    try {
        const source = await readChangelogSource();
        if (source === null) return null;
        const data = JSON.parse(source) as { versions?: unknown };
        if (!Array.isArray(data.versions)) return null;
        const versions = (data.versions as ChangelogVersion[])
            .map((version) => ({
                version: version.version,
                date: version.date ?? null,
                // The markdown bodies travel apart from the versions, see
                // splitChangeBodies.
                changes: (version.changes ?? []).map((change) => ({
                    hash: change.hash,
                    level: change.level,
                    title: change.title,
                    packages: change.packages ?? [],
                    body: typeof change.body === 'string' ? change.body : '',
                })),
            }))
            .filter((version) => typeof version.version === 'string');
        const window = changelogWindow(versions, CHANGELOG_VERSIONS);
        return { ...splitChangeBodies(window.versions), earlierMajors: window.earlierMajors };
    } catch (err) {
        console.warn('[changelog] fetch failed:', (err as Error).message);
        return null;
    }
}

/** Every prerendered page, collected by ssgOptions.onPageRendered and audited once all are written. */
const renderedPages: RenderedPage[] = [];

export default defineConfig(async () => {
    const changelog = await fetchChangelog();
    return {
        define: {
            __BUNDLE_SIZE__: JSON.stringify(await fetchBundleSize()),
            __CHANGELOG__: JSON.stringify(changelog?.versions ?? null),
            __CHANGELOG_EARLIER_MAJORS__: JSON.stringify(changelog?.earlierMajors ?? []),
            __CHANGELOG_BODIES__: JSON.stringify(changelog?.bodies ?? {}),
        },
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url)),
            },
        },
        // `HomeCloseSection.vue` displays a sample integration snippet containing
        // `import '@templatical/editor/style.css'`, because that is what a reader
        // wiring up the SDK would actually write. The dependency scanner cannot tell
        // a displayed import from a real one, and `@templatical/editor` is
        // deliberately not a dependency here — the hero editor loads it from the
        // unpkg CDN at runtime instead.
        //
        // Without this exclude the scanner fails to resolve it and aborts the WHOLE
        // scan, starting the dev server with pre-bundling disabled for every
        // dependency (17 optimized -> 0). It costs a slower cold start and prints one
        // warning that scrolls past; the build is unaffected, so nothing else catches
        // it. `tests/vite/dep-scan.test.ts` holds the invariant.
        //
        // `@anthropic-ai/sdk` is the same case: the /features AI section's "Model
        // adapter" tab shows `import Anthropic from '@anthropic-ai/sdk'`, a server-side
        // import the site never runs.
        optimizeDeps: {
            exclude: ['@templatical/editor', '@anthropic-ai/sdk'],
        },
        ssgOptions: {
            onPageRendered(route: string, html: string) {
                renderedPages.push({ route, html });
                return html;
            },
            async onFinished() {
                const problems = auditPages(renderedPages);
                if (problems.length > 0) {
                    throw new Error(
                        `[seo] the prerendered pages would ship broken head tags:\n${problems.join('\n')}`,
                    );
                }
                await writeFile(
                    new URL('./dist/sitemap.xml', import.meta.url),
                    buildSitemap(renderedPages.map(({ route }) => route)),
                );
            },
        },
        plugins: [vue(), tailwindcss()],
    };
});
