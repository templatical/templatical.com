import { describe, expect, it } from 'vitest';
import de from '@/i18n/locales/de';
import en from '@/i18n/locales/en';
import { STABLE_LAUNCH, launchExpiry, launchIsActive } from '@/lib/launch-promotion';
import { LOCALIZED_URLS } from '@/lib/urls';
import { RELEASE_AREAS, STABLE_RELEASE, STABLE_RELEASE_PATH, releaseDate } from '@/lib/v1-release';
import { routes } from '@/router';
import heroSection from '@/components/HeroSection.vue?raw';
import releasePage from '@/pages/ReleaseV1.vue?raw';

const at = (iso: string) => Date.parse(iso);

describe('1.0 hero link window', () => {
    const released = [
        { version: '1.0.0', date: '2027-01-04' },
        { version: '0.67.8', date: '2026-12-24' },
    ];

    it('names the 1.0.0 release and the 30-day rule the countdown link uses', () => {
        expect(STABLE_LAUNCH).toEqual({ version: STABLE_RELEASE, days: 30 });
    });

    it('stays hidden while the changelog has no 1.0.0 entry', () => {
        const before = [{ version: '0.67.8', date: '2026-12-24' }];
        expect(launchIsActive(before, STABLE_LAUNCH, at('2026-12-25T12:00:00Z'))).toBe(false);
        expect(launchIsActive([], STABLE_LAUNCH, at('2027-01-05T00:00:00Z'))).toBe(false);
        expect(
            launchIsActive([{ version: '1.0.0', date: null }], STABLE_LAUNCH, at('2027-01-05')),
        ).toBe(false);
    });

    it('shows from the 1.0.0 date until the start of day 30 in UTC', () => {
        expect(launchIsActive(released, STABLE_LAUNCH, at('2027-01-03T23:59:59Z'))).toBe(false);
        expect(launchIsActive(released, STABLE_LAUNCH, at('2027-01-04T00:00:00Z'))).toBe(true);
        expect(launchExpiry(released, STABLE_LAUNCH)).toBe(at('2027-02-03T00:00:00Z'));
        expect(launchIsActive(released, STABLE_LAUNCH, at('2027-02-02T23:59:59Z'))).toBe(true);
        expect(launchIsActive(released, STABLE_LAUNCH, at('2027-02-03T00:00:00Z'))).toBe(false);
    });

    it('wires the hero link to that window and to the announcement route', () => {
        expect(heroSection).toContain('refreshLaunch(showStableLaunch, STABLE_LAUNCH)');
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

    it('recommends the Agent Skill, with its install command and docs link, in both locales', () => {
        expect(LOCALIZED_URLS.agentSkillDocs).toEqual({
            en: 'https://docs.templatical.com/guide/agent-skill',
            de: 'https://docs.templatical.com/de/guide/agent-skill',
        });
        // The commands are locale-independent code on the page, outside i18n, so
        // both locales render the same strings; the link resolves per locale.
        expect(releasePage).toContain(
            "const skillInstallCommand = 'npx skills add templatical/sdk';",
        );
        expect(releasePage).toContain(
            "const skillUpdateCommand = 'npx skills update templatical';",
        );
        expect(releasePage).toContain('{{ skillInstallCommand }}');
        expect(releasePage).toContain('{{ skillUpdateCommand }}');
        expect(releasePage).toContain(':href="localizedUrl(\'agentSkillDocs\', locale)"');
        expect(releasePage).toContain(':href="localizedUrl(\'migratingTo1Docs\', locale)"');

        for (const locale of [en, de]) {
            const { upgrade, links } = locale.releaseV1;
            expect(links.agentSkill).toBe('Templatical Agent Skill');
            expect(upgrade.skillLead).toMatch(/Templatical Agent Skill/);
            expect(upgrade.skillPrompt).toMatch(/templatical validate/);
            expect(upgrade.steps).toHaveLength(5);
        }
        expect(en.releaseV1.upgrade.skillPrompt).toContain('“upgrade Templatical to 1.0”');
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
            locale.releaseV1.upgrade.skillLead,
            locale.releaseV1.upgrade.skillUpdate,
            locale.releaseV1.upgrade.skillPrompt,
            locale.releaseV1.upgrade.rolloutLead,
            locale.releaseV1.upgrade.manual,
        ];
        for (const message of [...compiled(en), ...compiled(de)]) {
            expect(message.replace('{date}', ''), message).not.toMatch(/[{}@|]/);
            // vue-i18n warns "Detected HTML" on any `<…>`, such as a `<file>` placeholder.
            expect(message, message).not.toMatch(/<[a-z]/i);
        }
    });
});
