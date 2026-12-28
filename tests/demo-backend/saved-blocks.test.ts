import { describe, expect, it } from 'vitest';
import type { Block, SavedBlockInput } from '@templatical/types';
import { createStore, memoryStorage } from '@/lib/demo-backend/store';
import { createSavedBlocksProvider } from '@/lib/demo-backend/saved-blocks';

const blocks = (marker: string): Block[] =>
    [{ id: marker, type: 'paragraph', content: marker }] as unknown as Block[];

/**
 * A create() input as the 1.0 editor sends it, with `schemaVersion`. Asserted rather
 * than annotated so it compiles against the installed 0.x types, which lack the field,
 * and 1.0's, which require it.
 */
const input = (fields: { name: string; content: Block[]; category?: string }, schemaVersion = 1) =>
    ({ ...fields, schemaVersion }) as SavedBlockInput;

/** The version an entry carries, typed for either version of `@templatical/types`. */
const versionOf = (entry: object | undefined) =>
    (entry as { schemaVersion?: number } | undefined)?.schemaVersion;

function setup() {
    const store = createStore(memoryStorage());
    const provider = createSavedBlocksProvider(store);
    if (typeof provider.create !== 'function') throw new Error('create must be a function');
    if (typeof provider.update !== 'function') throw new Error('update must be a function');
    if (typeof provider.delete !== 'function') throw new Error('delete must be a function');
    return {
        store,
        provider,
        create: provider.create,
        update: provider.update,
        remove: provider.delete,
    };
}

describe('createSavedBlocksProvider', () => {
    it('starts empty', async () => {
        expect(await setup().provider.list()).toEqual([]);
    });

    it('create() assigns the id — the editor never generates one', async () => {
        const { create, provider } = setup();

        const entry = await create(
            input({ name: 'Footer', content: blocks('a'), category: 'Brand' }),
        );

        expect(entry.id).toEqual(expect.any(String));
        expect(entry.name).toBe('Footer');
        expect(entry.category).toBe('Brand');

        // The return value alone would still pass if create() never wrote the
        // entry back — confirm the store itself carries it.
        const [stored] = await provider.list();
        expect(stored?.id).toBe(entry.id);
        expect(stored?.name).toBe('Footer');
        expect(stored?.category).toBe('Brand');
        expect(stored?.content).toEqual(blocks('a'));
    });

    it('update() merges only the keys present', async () => {
        const { create, update, provider } = setup();
        const entry = await create(
            input({ name: 'Footer', content: blocks('a'), category: 'Brand' }),
        );

        const renamed = await update(entry.id, { name: 'Footer v2' });

        expect(renamed.name).toBe('Footer v2');
        expect(renamed.category).toBe('Brand');
        expect(renamed.content).toEqual(blocks('a'));

        // Confirm the merge landed in the store, not just the return value.
        const [stored] = await provider.list();
        expect(stored?.name).toBe('Footer v2');
        expect(stored?.category).toBe('Brand');
        expect(stored?.content).toEqual(blocks('a'));
    });

    it('update() with an empty category clears it, distinct from omitting the key', async () => {
        const { create, update, provider } = setup();
        const entry = await create(
            input({ name: 'Footer', content: blocks('a'), category: 'Brand' }),
        );

        // An empty patch changes nothing — category is left standing.
        const untouched = await update(entry.id, {});
        expect(untouched.category).toBe('Brand');

        // An explicit empty string clears it — a different patch, a
        // different result, not just "one of the two works".
        const cleared = await update(entry.id, { category: '' });
        expect(cleared.category).toBe('');

        const [stored] = await provider.list();
        expect(stored?.category).toBe('');
    });

    it('delete() removes only the targeted entry', async () => {
        const { create, remove, provider } = setup();
        const keep = await create(input({ name: 'Header', content: blocks('a') }));
        const gone = await create(input({ name: 'Footer', content: blocks('b') }));

        await remove(gone.id);

        const remaining = await provider.list();
        expect(remaining).toHaveLength(1);
        expect(remaining[0]?.id).toBe(keep.id);
    });

    it('update() rejects for an unknown id', async () => {
        const { update } = setup();

        await expect(update('nope', { name: 'x' })).rejects.toThrow(/nope/);
    });

    it('stores schemaVersion from create() and update(), and returns it from list() (1.0)', async () => {
        const { create, update, provider } = setup();
        const entry = await create(input({ name: 'Footer', content: blocks('a') }));

        expect(versionOf(entry)).toBe(1);
        const [stored] = await provider.list();
        expect(versionOf(stored)).toBe(1);

        await update(entry.id, { content: blocks('b'), schemaVersion: 2 } as Parameters<
            typeof update
        >[1]);
        const [patched] = await provider.list();
        expect(versionOf(patched)).toBe(2);
        expect(patched?.content).toEqual(blocks('b'));
    });

    it('returns an entry stored without schemaVersion as version 0, never missing', async () => {
        const { store, provider } = setup();
        // An entry saved by the 0.x hero, before the editor sent a version.
        store.write('saved-blocks', [{ id: 'sb-old', name: 'Old', content: blocks('a') }]);

        const [entry] = await provider.list();

        expect(entry?.id).toBe('sb-old');
        expect(versionOf(entry)).toBe(0);
    });
});
