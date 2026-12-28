/**
 * Which releases /changelog renders. From 1.0 the page lists only the current
 * major; earlier majors live on the docs archive pages (`changelog/v<N>`), which
 * the page links instead.
 *
 * Imported by vite.config.ts at build time, so it stays free of `@/` imports and
 * of anything the client bundle would pull in.
 */

/** The major version of a `MAJOR.MINOR.PATCH` string, or null when it isn't one. */
export function majorOf(version: string): number | null {
    const match = /^(\d+)\.\d+\.\d+/.exec(version);
    return match ? Number(match[1]) : null;
}

/**
 * The newest major in the feed. Taken as the highest major rather than the first
 * entry's, so a 0.x patch released after 1.0 cannot pull the page back to 0.x.
 * Never a constant: it moves to 2 by itself when 2.0.0 lands.
 */
export function currentMajor(versions: readonly { version: string }[]): number | null {
    const majors = versions.map((v) => majorOf(v.version)).filter((m): m is number => m !== null);
    return majors.length ? Math.max(...majors) : null;
}

export interface ChangelogWindow<T> {
    /** The current major's releases, newest first, at most `cap` of them. */
    versions: T[];
    /** Earlier majors present in the feed, newest first: one archive link each. */
    earlierMajors: number[];
}

/**
 * Keeps the current major's releases, then applies the cap. Before 1.0.0 is in
 * the feed the current major is 0 and every entry passes, so the page is
 * unchanged.
 */
export function changelogWindow<T extends { version: string }>(
    versions: readonly T[],
    cap: number,
): ChangelogWindow<T> {
    const major = currentMajor(versions);
    if (major === null) return { versions: versions.slice(0, cap), earlierMajors: [] };

    const earlier = new Set<number>();
    for (const { version } of versions) {
        const m = majorOf(version);
        if (m !== null && m < major) earlier.add(m);
    }

    return {
        versions: versions.filter((v) => majorOf(v.version) === major).slice(0, cap),
        earlierMajors: [...earlier].sort((a, b) => b - a),
    };
}

/** What `splitChangeBodies` returns: the versions without bodies, and the bodies apart. */
export interface SplitBodies<V> {
    versions: V[];
    /**
     * Version → one markdown body per change, in the feed's order, `''` for a change
     * without one. A version with no body at all is left out.
     */
    bodies: Record<string, string[]>;
}

/**
 * Moves each change's markdown `body` out of the versions.
 *
 * The versions go into `__CHANGELOG__`, which the home page reads too, while the
 * bodies go into `__CHANGELOG_BODIES__`, which only the changelog page reads: 1.0.0
 * alone carries about 19 kB gzipped of them, and the home page needs none. Bodies
 * are keyed by position because a change's `hash` is not unique within a release:
 * every changeset of a squash merge shares the merge commit's hash.
 */
export function splitChangeBodies<
    C extends { body?: unknown },
    V extends { version: string; changes: readonly C[] },
>(versions: readonly V[]): SplitBodies<Omit<V, 'changes'> & { changes: Omit<C, 'body'>[] }> {
    const bodies: Record<string, string[]> = {};
    const stripped = versions.map(({ changes, ...rest }) => {
        const texts = changes.map(({ body }) => (typeof body === 'string' ? body : ''));
        if (texts.some((text) => text !== '')) bodies[rest.version] = texts;
        return {
            ...rest,
            changes: changes.map(({ body: _body, ...change }) => change),
        };
    });
    return { versions: stripped, bodies };
}
