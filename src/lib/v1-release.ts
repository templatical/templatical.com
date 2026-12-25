import type { ChangelogVersion } from '@/composables/useChangelog';

/**
 * The 1.0 announcement: the home hero link and the /changelog/1-0 page.
 *
 * This branch is prepared before 1.0.0 publishes and merged after it. The hero link
 * reads the build-time changelog, so a build that runs before 1.0.0 is in
 * `changelog.json` (a PR preview, or a merge that lands too early) renders no link.
 */
export const STABLE_RELEASE = '1.0.0';

export const STABLE_RELEASE_PATH = '/changelog/1-0';

type Versioned = Pick<ChangelogVersion, 'version'>;
type Dated = Pick<ChangelogVersion, 'version' | 'date'>;

/** `major.minor.patch` as numbers, or null for anything else, a prerelease included. */
function parseRelease(version: string): [number, number, number] | null {
    const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
    return match ? [Number(match[1]), Number(match[2]), Number(match[3])] : null;
}

function atOrAfter(version: string, release: string): boolean {
    const a = parseRelease(version);
    const b = parseRelease(release);
    if (!a || !b) return false;
    for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
    return true;
}

/**
 * True when any changelog version is `release` or later. Order-independent, so it
 * does not trust the feed's sort, and false for an empty or failed feed.
 */
export function hasReleased(versions: readonly Versioned[], release = STABLE_RELEASE): boolean {
    return versions.some(({ version }) => atOrAfter(version, release));
}

/** The release's `YYYY-MM-DD` date, or null when it is not in the feed's window or undated. */
export function releaseDate(versions: readonly Dated[], release = STABLE_RELEASE): string | null {
    const date = versions.find(({ version }) => version === release)?.date;
    return date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
}

export type ReleaseAreaKey =
    | 'templates'
    | 'tables'
    | 'editorOptions'
    | 'theming'
    | 'errors'
    | 'collaboration'
    | 'ai'
    | 'importers'
    | 'quality'
    | 'packages';

export interface ReleaseArea {
    key: ReleaseAreaKey;
    /** `[before, after]` pairs, shown as code. Literal API names, so not translated. */
    renames: readonly (readonly [string, string])[];
}

/**
 * The headline changes by area. Every rename is copied from a `major` changeset on
 * the SDK's `v1` branch (`.changeset/v1-*.md`, `template-schema-version.md`,
 * `table-rich-cells.md`, `collaboration-join-abort-signal.md`); the prose for each
 * area is `releaseV1.areas.<key>` in both locales. This is a summary: the migration
 * guide on docs.templatical.com is the complete list, and the page links there.
 */
export const RELEASE_AREAS: readonly ReleaseArea[] = [
    { key: 'templates', renames: [] },
    { key: 'tables', renames: [] },
    {
        key: 'editorOptions',
        renames: [
            ['init({ locale })', 'init({ uiLocale })'],
            ['editor.setTheme()', 'editor.setUiTheme()'],
            ['init({ theme })', 'init({ themeOverrides })'],
            ['init({ onRequestMedia })', 'init({ media: { onRequest } })'],
            ['init({ onRemoteChange })', 'init({ collaboration: { onRemoteChange } })'],
            [
                'init({ branding, smallScreenNotice, mobileOverrides })',
                'init({ chrome: { branding, smallScreenNotice, mobileOverrides } })',
            ],
        ],
    },
    {
        key: 'theming',
        renames: [
            ['--tpl-primary-light', '--tpl-primary-subtle'],
            ['ThemeOverrides.primaryLight', 'ThemeOverrides.primarySubtle'],
        ],
    },
    {
        key: 'errors',
        renames: [
            [
                'new SdkError(message, statusCode, code, details)',
                'new SdkError(message, { statusCode, code, details, cause })',
            ],
            ['error.isNotFound', 'error.statusCode === 404'],
        ],
    },
    {
        key: 'collaboration',
        renames: [
            [
                'addBlock(block, sectionId, column, index)',
                'addBlock(block, { parent: { sectionId, column }, index })',
            ],
            ['CollaborationMember.userId', 'CollaborationMember.id'],
        ],
    },
    {
        key: 'ai',
        renames: [
            ['X-Templatical-Session', 'Templatical-Session'],
            ['POST /templates/{template}/translate', 'POST /templates/{template}/ai/translate'],
        ],
    },
    {
        key: 'importers',
        renames: [
            ['ImportReportEntry.beeFreeModuleType', 'ImportReportEntry.sourceType'],
            ['ImportReportEntry.templaticalBlockType', 'ImportReportEntry.blockType'],
        ],
    },
    {
        key: 'quality',
        renames: [
            ['LintOptions.accessibility', 'LintOptions.a11y'],
            [
                'validateTemplate(content, definitions)',
                'validateTemplate(content, { definitions })',
            ],
        ],
    },
    {
        key: 'packages',
        renames: [['SocialIconsBlock', 'SocialBlock']],
    },
];
