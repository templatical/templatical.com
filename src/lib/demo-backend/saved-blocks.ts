import type { SavedBlock, SavedBlocksProvider } from '@templatical/types';
import type { DemoStore } from './store';

const KEY = 'saved-blocks';

/**
 * 1.0 makes `schemaVersion` required on `SavedBlock` and `SavedBlockInput`: the editor
 * sends it with every create and content update, and the store returns it from `list`
 * unchanged, so `useSavedBlocks` knows which entries to migrate. An entry stored before
 * 1.0 is returned with `schemaVersion: 0`, never missing. The installed
 * `@templatical/types` is 0.x until the 1.0 bump, so the field is typed here, in a shape
 * that is the same as 1.0's `SavedBlock`; drop this once it is ^1.
 */
type Versioned<T> = Omit<T, 'schemaVersion'> & { schemaVersion: number };

/** The version an entry was stored at; 0 for one stored before the editor sent it. */
const storedVersion = (value: object): number => {
    const version = (value as { schemaVersion?: unknown }).schemaVersion;
    return typeof version === 'number' ? version : 0;
};

export function createSavedBlocksProvider(store: DemoStore): SavedBlocksProvider {
    function read(): Versioned<SavedBlock>[] {
        const stored = store.read<SavedBlock[]>(KEY);
        if (!Array.isArray(stored)) return [];
        return stored.map((entry) => ({ ...entry, schemaVersion: storedVersion(entry) }));
    }

    function requireIndex(entries: Versioned<SavedBlock>[], id: string): number {
        const index = entries.findIndex((e) => e.id === id);
        if (index === -1) throw new Error(`No saved block stored under "${id}"`);
        return index;
    }

    return {
        list: async () => read(),

        create: async (input) => {
            const entry: Versioned<SavedBlock> = {
                // Store-assigned: the editor never generates one, so the store
                // stays the authority on identity.
                id: `sb-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                name: input.name,
                content: input.content,
                schemaVersion: storedVersion(input),
                ...(input.category === undefined ? {} : { category: input.category }),
            };
            store.write(KEY, [...read(), entry]);
            return entry;
        },

        update: async (id, patch) => {
            const entries = read();
            const index = requireIndex(entries, id);
            // Only the keys present are changing: `category: ''` clears it,
            // omitting it leaves it alone. A patch carrying `content` carries
            // `schemaVersion` too, and the spread keeps it.
            const updated: Versioned<SavedBlock> = { ...entries[index]!, ...patch };
            entries[index] = updated;
            store.write(KEY, entries);
            return updated;
        },

        delete: async (id) => {
            const entries = read();
            requireIndex(entries, id);
            store.write(
                KEY,
                entries.filter((e) => e.id !== id),
            );
        },
    };
}
