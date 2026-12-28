import type { ChangelogVersion } from '@/composables/useChangelog';

/**
 * The 1.0 announcement: the home hero link and the /changelog/1-0 page.
 *
 * This branch is prepared before 1.0.0 publishes and merged after it. The hero link
 * follows the countdown link's rule (`STABLE_LAUNCH` in launch-promotion.ts): it
 * shows for 30 days from the 1.0.0 date in the build-time changelog, so a build
 * without 1.0.0 in `changelog.json` (a PR preview, or an early merge) shows none.
 */
export const STABLE_RELEASE = '1.0.0';

export const STABLE_RELEASE_PATH = '/changelog/1-0';

type Dated = Pick<ChangelogVersion, 'version' | 'date'>;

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
    | 'core'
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
    {
        key: 'templates',
        renames: [
            ["SectionHero.verticalAlign: 'middle'", "SectionHero.verticalAlign: 'center'"],
            ['CountdownBlock.backgroundColor', 'CountdownBlock.digitBackgroundColor'],
        ],
    },
    { key: 'tables', renames: [] },
    {
        key: 'editorOptions',
        renames: [
            ['init({ locale })', 'init({ uiLocale })'],
            ['editor.setTheme()', 'editor.setUiTheme()'],
            ['init({ theme })', 'init({ themeOverrides })'],
            ['init({ onRequestMedia })', 'init({ media: { onRequest } })'],
            ['init({ onRemoteChange })', 'init({ collaboration: { onRemoteChange } })'],
            ['init({ versionHistory: { get } })', 'init({ versionHistory: { getContent } })'],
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
        key: 'core',
        renames: [
            [
                'addBlock(block, sectionId, column, index)',
                'addBlock(block, { parent: { sectionId, column }, index })',
            ],
            ['useEditor().removeBlock(blockId)', 'useEditor().deleteBlock(blockId)'],
            ['setDarkMode(value)', 'setDarkPreview(value)'],
        ],
    },
    {
        key: 'collaboration',
        renames: [
            [
                'acquireLock(templateId, blockId, locale)',
                'locks.acquire({ templateId, blockId, locale })',
            ],
            ['lock_held', 'block_locked'],
            ['CollaborationMember.userId', 'CollaborationMember.id'],
        ],
    },
    {
        key: 'ai',
        renames: [
            ['X-Templatical-Session', 'Templatical-Session'],
            ['POST /templates/{template}/translate', 'POST /templates/{template}/ai/translate'],
            ['POST /templates/{template}/ai/generate', 'POST /templates/{template}/ai/chat'],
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
