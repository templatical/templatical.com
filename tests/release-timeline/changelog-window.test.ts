import { describe, expect, it } from 'vitest';
import { createI18n } from 'vue-i18n';
import de from '@/i18n/locales/de';
import en from '@/i18n/locales/en';
import { changelogWindow, currentMajor, majorOf } from '@/lib/changelog-window';
import { buildCadence } from '@/lib/releaseTimeline';
import { changelogArchiveUrl } from '@/lib/urls';
import changelogPage from '@/pages/Changelog.vue?raw';

const viteConfig = Object.values(
    import.meta.glob<string>('../../vite.config.ts', {
        query: '?raw',
        import: 'default',
        eager: true,
    }),
)[0];

/** `count` releases of one major, newest first: `M.(count-1).0` down to `M.0.0`. */
const releases = (major: number, count: number) =>
    Array.from({ length: count }, (_, i) => ({ version: `${major}.${count - 1 - i}.0` }));

describe('majorOf and currentMajor', () => {
    it('reads the major of a semver string', () => {
        expect(majorOf('0.67.8')).toBe(0);
        expect(majorOf('1.0.0')).toBe(1);
        expect(majorOf('12.3.4-beta.1')).toBe(12);
        expect(majorOf('next')).toBeNull();
    });

    it('takes the highest major, not the first entry', () => {
        // A 0.x patch released after 1.0 sits on top of a date-ordered feed.
        expect(currentMajor([{ version: '0.67.9' }, { version: '1.0.0' }])).toBe(1);
        expect(currentMajor([])).toBeNull();
    });
});

describe('changelogWindow', () => {
    it('keeps a 0.x-only feed as it is, with no archive link', () => {
        const feed = releases(0, 8);
        expect(changelogWindow(feed, 20)).toEqual({ versions: feed, earlierMajors: [] });
    });

    it('caps a 0.x-only feed at the window size', () => {
        const window = changelogWindow(releases(0, 30), 20);
        expect(window.versions).toHaveLength(20);
        expect(window.versions[0].version).toBe('0.29.0');
        expect(window.versions[19].version).toBe('0.10.0');
        expect(window.earlierMajors).toEqual([]);
    });

    it('shows only 1.x once 1.0.0 is in the feed, and links 0.x', () => {
        const window = changelogWindow([{ version: '1.0.0' }, ...releases(0, 30)], 20);
        expect(window.versions).toEqual([{ version: '1.0.0' }]);
        expect(window.earlierMajors).toEqual([0]);
    });

    it('applies the cap after the major filter', () => {
        // 5 new 1.x releases on top of 30 0.x ones: the window is the 5, not 20 mixed.
        const window = changelogWindow([...releases(1, 5), ...releases(0, 30)], 20);
        expect(window.versions.map((v) => v.version)).toEqual([
            '1.4.0',
            '1.3.0',
            '1.2.0',
            '1.1.0',
            '1.0.0',
        ]);

        const full = changelogWindow([...releases(1, 25), ...releases(0, 30)], 20);
        expect(full.versions).toHaveLength(20);
        expect(full.versions.every((v) => v.version.startsWith('1.'))).toBe(true);
    });

    it('drops a late 0.x patch from the 1.x window', () => {
        const window = changelogWindow(
            [{ version: '0.67.9' }, { version: '1.0.0' }, { version: '0.67.8' }],
            20,
        );
        expect(window.versions).toEqual([{ version: '1.0.0' }]);
        expect(window.earlierMajors).toEqual([0]);
    });

    it('moves to 2.x by itself and links every earlier major, newest first', () => {
        const window = changelogWindow(
            [{ version: '2.0.0' }, ...releases(1, 3), ...releases(0, 3)],
            20,
        );
        expect(window.versions).toEqual([{ version: '2.0.0' }]);
        expect(window.earlierMajors).toEqual([1, 0]);
    });

    it('keeps the entry fields it was given', () => {
        const entry = { version: '1.0.0', date: '2026-12-25', changes: [] };
        expect(changelogWindow([entry], 20).versions[0]).toBe(entry);
    });
});

describe('build and page wiring', () => {
    it('windows the feed in vite.config.ts and injects both halves', () => {
        expect(viteConfig).toContain('changelogWindow(versions, CHANGELOG_VERSIONS)');
        expect(viteConfig).toContain('__CHANGELOG__: JSON.stringify(changelog?.versions ?? null)');
        expect(viteConfig).toContain(
            '__CHANGELOG_EARLIER_MAJORS__: JSON.stringify(changelog?.earlierMajors ?? [])',
        );
        expect(viteConfig).toMatch(/const CHANGELOG_VERSIONS = 20;/);
    });

    it('links each earlier major to its English docs archive page', () => {
        expect(changelogArchiveUrl(0)).toBe('https://docs.templatical.com/changelog/v0');
        expect(changelogArchiveUrl(1)).toBe('https://docs.templatical.com/changelog/v1');
        expect(changelogPage).toContain('v-if="earlierMajors.length"');
        expect(changelogPage).toContain('v-for="major in earlierMajors"');
        expect(changelogPage).toContain(':href="changelogArchiveUrl(major)"');
    });

    it('hides the cadence plot when the window holds a single release', () => {
        expect(buildCadence([{ version: '1.0.0', date: '2026-12-25' }])).toBeNull();
    });
});

describe('changelog copy', () => {
    const i18n = createI18n({
        legacy: false,
        locale: 'en',
        missingWarn: false,
        fallbackWarn: false,
        messages: { en, de },
    });
    const { t } = i18n.global;
    const latest = (locale: 'en' | 'de', count: number, major: number) => {
        i18n.global.locale.value = locale;
        return t('changelog.showingLatest', { count, major }, count);
    };

    it('reads right for a window of one, a few, and the full cap', () => {
        expect(latest('en', 1, 1)).toBe('Showing the latest 1.x release.');
        expect(latest('en', 3, 1)).toBe('Showing the 3 latest 1.x releases.');
        expect(latest('en', 20, 0)).toBe('Showing the 20 latest 0.x releases.');
        expect(latest('de', 1, 1)).toBe('Das neueste Release von 1.x.');
        expect(latest('de', 3, 1)).toBe('Die 3 neuesten Releases von 1.x.');
    });

    it('pluralises the cadence span', () => {
        i18n.global.locale.value = 'en';
        expect(t('changelog.cadence.spanDays', 1)).toBe('1 day');
        expect(t('changelog.cadence.spanDays', 9)).toBe('9 days');
        i18n.global.locale.value = 'de';
        expect(t('changelog.cadence.spanDays', 1)).toBe('1 Tag');
        expect(t('changelog.cadence.spanDays', 9)).toBe('9 Tagen');
    });

    it('labels the archive link by major', () => {
        i18n.global.locale.value = 'en';
        expect(t('changelog.archive.link', { major: 0 })).toBe('0.x releases');
        i18n.global.locale.value = 'de';
        expect(t('changelog.archive.link', { major: 0 })).toBe('Releases 0.x');
    });

    it('no longer claims one docs page holds the full history', () => {
        expect(en.changelog.fullHistory.description).not.toMatch(/first release|full history/);
        expect(en.changelog.fullHistory.description).toMatch(/archive pages/);
        expect(de.changelog.fullHistory.description).not.toMatch(/ersten Release|Historie/);
        expect(de.changelog.fullHistory.description).toMatch(/Archivseiten/);
    });
});
