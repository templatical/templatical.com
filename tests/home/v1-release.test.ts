import { describe, expect, it } from 'vitest';
import de from '@/i18n/locales/de';
import en from '@/i18n/locales/en';
import { LOCALIZED_URLS } from '@/lib/urls';
import {
    RELEASE_AREAS,
    STABLE_RELEASE,
    STABLE_RELEASE_PATH,
    hasReleased,
    releaseDate,
} from '@/lib/v1-release';
import { routes } from '@/router';
import heroSection from '@/components/HeroSection.vue?raw';

describe('1.0 hero link gate', () => {
    it('stays hidden while the changelog tops out below 1.0.0', () => {
        expect(hasReleased([{ version: '0.67.8' }, { version: '0.67.7' }])).toBe(false);
        expect(hasReleased([{ version: '0.99.99' }])).toBe(false);
    });

    it('shows from 1.0.0 on, whatever order the feed uses', () => {
        expect(hasReleased([{ version: '1.0.0' }, { version: '0.67.8' }])).toBe(true);
        expect(hasReleased([{ version: '0.67.8' }, { version: '1.2.3' }])).toBe(true);
        expect(hasReleased([{ version: '2.0.0' }])).toBe(true);
    });

    it('stays hidden for a prerelease, a malformed version or a failed feed', () => {
        expect(hasReleased([{ version: '1.0.0-rc.1' }])).toBe(false);
        expect(hasReleased([{ version: 'v1.0.0' }])).toBe(false);
        expect(hasReleased([])).toBe(false);
    });

    it('gates the hero link on hasReleased and points it at the announcement route', () => {
        expect(STABLE_RELEASE).toBe('1.0.0');
        expect(heroSection).toContain('hasReleased(versions.value)');
        expect(heroSection).toMatch(/v-if="showStableLaunch"\s+:to="STABLE_RELEASE_PATH"/);
        expect(routes.map((route) => route.path)).toContain(STABLE_RELEASE_PATH);
    });
});

describe('1.0 release date', () => {
    it('reads the 1.0.0 date from the changelog', () => {
        const versions = [
            { version: '1.0.1', date: '2027-01-05' },
            { version: '1.0.0', date: '2027-01-02' },
        ];
        expect(releaseDate(versions)).toBe('2027-01-02');
    });

    it('returns null when 1.0.0 is missing, undated or malformed', () => {
        expect(releaseDate([{ version: '0.67.8', date: '2026-12-24' }])).toBeNull();
        expect(releaseDate([{ version: '1.0.0', date: null }])).toBeNull();
        expect(releaseDate([{ version: '1.0.0', date: 'soon' }])).toBeNull();
    });
});

describe('1.0 announcement copy', () => {
    it('links the migration guide and the versioning policy in both locales', () => {
        expect(LOCALIZED_URLS.migratingTo1Docs).toEqual({
            en: 'https://docs.templatical.com/guide/migrating-to-1',
            de: 'https://docs.templatical.com/de/guide/migrating-to-1',
        });
        expect(LOCALIZED_URLS.versioningDocs).toEqual({
            en: 'https://docs.templatical.com/guide/versioning',
            de: 'https://docs.templatical.com/de/guide/versioning',
        });
    });

    it('has a title and body for every area, in both locales', () => {
        for (const { key } of RELEASE_AREAS) {
            expect(en.releaseV1.areas[key].title, key).not.toBe('');
            expect(en.releaseV1.areas[key].body, key).not.toBe('');
            expect(de.releaseV1.areas[key].title, key).not.toBe('');
            expect(de.releaseV1.areas[key].body, key).not.toBe('');
        }
        expect(Object.keys(en.releaseV1.areas).sort()).toEqual(
            RELEASE_AREAS.map(({ key }) => key).sort(),
        );
    });

    it('lists the 1.0 names the brief calls out', () => {
        const afters = RELEASE_AREAS.flatMap(({ renames }) => renames.map(([, after]) => after));
        expect(afters).toContain('init({ uiLocale })');
        expect(afters).toContain('init({ themeOverrides })');
        expect(afters).toContain(
            'init({ chrome: { branding, smallScreenNotice, mobileOverrides } })',
        );
    });

    it('uses the licence sentence', () => {
        expect(en.releaseV1.semver.licence).toBe(
            'Templatical is open source: every package is MIT-licensed.',
        );
    });

    it('keeps braces and @ out of messages compiled by t()', () => {
        // vue-i18n reads `{` as a placeholder and `@` as a linked message. Only the
        // `{date}` placeholder is intended; code with braces lives in RELEASE_AREAS.
        const compiled = (locale: typeof en) => [
            locale.releaseV1.meta.title,
            locale.releaseV1.meta.description,
            ...Object.values(locale.releaseV1.hero),
            ...Object.values(locale.releaseV1.links),
            locale.releaseV1.semver.headline,
            locale.releaseV1.semver.lead,
            locale.releaseV1.semver.licence,
            ...Object.values(locale.releaseV1.changes),
            ...Object.values(locale.releaseV1.areas).flatMap(({ title, body }) => [title, body]),
            locale.releaseV1.upgrade.headline,
            locale.releaseV1.upgrade.lead,
        ];
        for (const message of [...compiled(en), ...compiled(de)]) {
            expect(message.replace('{date}', ''), message).not.toMatch(/[{}@|]/);
        }
    });
});
