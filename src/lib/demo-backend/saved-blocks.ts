import type { SavedBlock, SavedBlocksProvider } from '@templatical/types';
import type { DemoStore } from './store';

const KEY = 'saved-blocks';

/**
 * 1.0 makes `schemaVersion` required on `SavedBlock` and `SavedBlockInput`: the editor
 * sends it with every create and content update, and the store returns it from `list`,
 * so `useSavedBlocks` knows which entries to migrate. The installed `@templatical/types`
 * is 0.x until the 1.0 bump, so the field is typed here; drop this once it is ^1.
 */
type Versioned<T> = T & { schemaVersion?: number };

export function createSavedBlocksProvider(store: DemoStore): SavedBlocksProvider {
    function read(): SavedBlock[] {
        const stored = store.read<SavedBlock[]>(KEY);
        return Array.isArray(stored) ? stored : [];
    }

    function requireIndex(entries: SavedBlock[], id: string): number {
        const index = entries.findIndex((e) => e.id === id);
        if (index === -1) throw new Error(`No saved block stored under "${id}"`);
        return index;
    }

    return {
        list: async () => read(),

        create: async (input) => {
            const { schemaVersion } = input as Versioned<typeof input>;
            const entry: Versioned<SavedBlock> = {
                // Store-assigned: the editor never generates one, so the store
                // stays the authority on identity.
                id: `sb-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                name: input.name,
                content: input.content,
                ...(schemaVersion === undefined ? {} : { schemaVersion }),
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
