import { describe, expect, it } from 'vitest';
import { createI18n } from 'vue-i18n';
import { parseChangeBody } from '@/composables/useChangelog';
import de from '@/i18n/locales/de';
import en from '@/i18n/locales/en';
import { splitChangeBodies } from '@/lib/changelog-window';
import releaseEntry from '@/components/ReleaseEntry.vue?raw';

describe('parseChangeBody', () => {
    it('returns no blocks for an empty body', () => {
        expect(parseChangeBody('')).toEqual([]);
        expect(parseChangeBody('\n\n')).toEqual([]);
    });

    it('reads bullets, keeping their inline markdown', () => {
        expect(parseChangeBody('- `removeBlock` → `deleteBlock`.\n- **Locks** move.')).toEqual([
            {
                kind: 'ul',
                items: [
                    { text: '`removeBlock` → `deleteBlock`.', children: [] },
                    { text: '**Locks** move.', children: [] },
                ],
            },
        ]);
    });

    it('nests indented bullets one level and joins indented continuation lines', () => {
        const body = [
            '- Backends stamp `schemaVersion`',
            '  on every batch.',
            '  - During a rolling deploy, read a missing one as 0',
            '    until every editor runs 1.0.',
            '- Second.',
        ].join('\n');
        expect(parseChangeBody(body)).toEqual([
            {
                kind: 'ul',
                items: [
                    {
                        text: 'Backends stamp `schemaVersion` on every batch.',
                        children: [
                            'During a rolling deploy, read a missing one as 0 until every editor runs 1.0.',
                        ],
                    },
                    { text: 'Second.', children: [] },
                ],
            },
        ]);
    });

    it('separates paragraphs and lists, joining a paragraph’s lines', () => {
        const body =
            'The AI wire renamed\nits routes.\n\n- `generate` → `chat`\n\nDeploy them together.';
        expect(parseChangeBody(body)).toEqual([
            { kind: 'p', text: 'The AI wire renamed its routes.' },
            { kind: 'ul', items: [{ text: '`generate` → `chat`', children: [] }] },
            { kind: 'p', text: 'Deploy them together.' },
        ]);
    });

    it('starts a paragraph after a list without a blank line between', () => {
        expect(parseChangeBody('- One\nAfter the list.')).toEqual([
            { kind: 'ul', items: [{ text: 'One', children: [] }] },
            { kind: 'p', text: 'After the list.' },
        ]);
    });

    it('keeps an orphan nested bullet as a top-level one instead of dropping it', () => {
        expect(parseChangeBody('  - Orphan')).toEqual([
            { kind: 'ul', items: [{ text: 'Orphan', children: [] }] },
        ]);
    });
});

describe('splitChangeBodies', () => {
    const change = (body?: string) => ({
        hash: '2edc56a',
        level: 'major',
        title: 'Breaking changes:',
        body,
    });

    it('moves bodies out by position, since changes of one squash merge share a hash', () => {
        const { versions, bodies } = splitChangeBodies([
            {
                version: '1.0.0',
                date: '2026-12-28',
                changes: [change('- a'), change(), change('- c')],
            },
            { version: '0.67.10', date: '2026-12-27', changes: [change('')] },
        ]);
        expect(bodies).toEqual({ '1.0.0': ['- a', '', '- c'] });
        expect(versions[0].changes).toEqual([
            { hash: '2edc56a', level: 'major', title: 'Breaking changes:' },
            { hash: '2edc56a', level: 'major', title: 'Breaking changes:' },
            { hash: '2edc56a', level: 'major', title: 'Breaking changes:' },
        ]);
        expect(versions[1]).toEqual({
            version: '0.67.10',
            date: '2026-12-27',
            changes: [{ hash: '2edc56a', level: 'major', title: 'Breaking changes:' }],
        });
    });

    it('treats a non-string body as none', () => {
        const { bodies } = splitChangeBodies([
            { version: '1.0.0', changes: [{ hash: 'x', body: 42 as unknown as string }] },
        ]);
        expect(bodies).toEqual({});
    });
});

describe('the entry disclosure', () => {
    it('keys each change by hash and position, never by hash alone', () => {
        expect(releaseEntry).toContain(':key="`${change.hash}-${index}`"');
        expect(releaseEntry).not.toContain(':key="change.hash"');
    });

    it('labels the disclosure by bullet count in both locales', () => {
        for (const [locale, messages, one, many] of [
            ['en', en, 'Show the change', 'Show the 12 changes'],
            ['de', de, 'Die Änderung anzeigen', 'Die 12 Änderungen anzeigen'],
        ] as const) {
            const { t } = createI18n({
                legacy: false,
                locale,
                messages: { [locale]: messages },
            }).global;
            expect(t('changelog.showChanges', 1)).toBe(one);
            expect(t('changelog.showChanges', 12)).toBe(many);
            expect(t('changelog.showDetails')).toBe(
                locale === 'en' ? 'Show details' : 'Details anzeigen',
            );
        }
    });
});
