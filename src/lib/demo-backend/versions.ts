import type {
    TemplateContent,
    TemplateVersion,
    TemplatesProvider,
    VersionHistoryProvider,
} from '@templatical/types';
import type { StoredVersion, VersionStore } from './version-store';
import { HYDRATED_VERSIONS } from './version-store';

/**
 * 1.0 renames the provider's `get` to `getContent`. The installed `@templatical/types`
 * is 0.x until the 1.0 bump and still requires `get`, so the provider carries both and
 * is checked with `satisfies` on a variable (no excess-property check), which compiles
 * against either version. The live site only ever runs this with the 1.0 editor, which
 * calls `getContent`; drop `get` once `@templatical/types` is ^1.
 */
export function createVersionHistoryProvider(versions: VersionStore, templates: TemplatesProvider) {
    function requireVersion(versionId: string): StoredVersion {
        const version = versions.read().find((v) => v.id === versionId);
        if (!version) throw new Error(`No version stored under "${versionId}"`);
        return version;
    }

    const getContent = async (_templateId: string, versionId: string): Promise<TemplateContent> =>
        requireVersion(versionId).content;

    const provider = {
        // Everything is in one store, so one page is the whole history and
        // there is no nextCursor to hand back.
        list: async (_templateId: string) => ({
            versions: versions.read().map((version, index) => {
                const entry: TemplateVersion = {
                    id: version.id,
                    createdAt: version.createdAt,
                    isAutomatic: version.isAutomatic,
                };
                // Safe to alias rather than copy: store.read() re-parses from a
                // JSON string on every call, so `version.content` is already a
                // fresh, unaliased object. A parsed-object cache added to
                // store.ts later would turn this into a live-reference leak
                // into stored state.
                if (index < HYDRATED_VERSIONS) entry.content = version.content;
                return entry;
            }),
        }),

        getContent,
        get: getContent,

        create: async (_templateId: string, content: TemplateContent): Promise<TemplateVersion> => {
            const version = versions.append(content, false);
            return {
                id: version.id,
                createdAt: version.createdAt,
                isAutomatic: version.isAutomatic,
                content: version.content,
            };
        },

        // The composition the contract documents for a backend with no atomic
        // restore endpoint: read the old content, then save it.
        restore: async (templateId: string, versionId: string) => {
            const content = requireVersion(versionId).content;
            if (typeof templates.save !== 'function') {
                throw new Error('Templates provider is read-only — cannot restore.');
            }
            return templates.save(templateId, { content });
        },
    };
    provider satisfies VersionHistoryProvider;
    return provider;
}
