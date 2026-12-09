import { describe, expect, it } from 'vitest';
import robots from '../../public/robots.txt?raw';
import headers from '../../public/_headers?raw';
import redirects from '../../public/_redirects?raw';

const directives = (file: string) =>
    file.split('\n').filter((line) => line.trim() !== '' && !line.startsWith('#'));

describe('robots.txt', () => {
    it('declares every content use as allowed, inside the catch-all group', () => {
        // A Content-Signal line applies to the User-agent group it sits in.
        expect(directives(robots).slice(0, 2)).toEqual([
            'User-agent: *',
            'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
        ]);
        expect(directives(robots).filter((line) => line.startsWith('User-agent:'))).toEqual([
            'User-agent: *',
        ]);
    });

    it('points crawlers at the sitemap', () => {
        expect(directives(robots)).toContain('Sitemap: https://templatical.com/sitemap.xml');
    });
});

describe('_headers', () => {
    it('gives the home page, and only it, a Link to llms.txt', () => {
        // A rule's URL starts at column 0 and its headers are indented under it.
        expect(directives(headers)).toEqual([
            '/',
            '  Link: </llms.txt>; rel="describedby"; type="text/plain"',
        ]);
    });
});

describe('_redirects', () => {
    it('sends the Agent Skills index and archive to the docs, which build them', () => {
        expect(directives(redirects)).toEqual([
            '/.well-known/agent-skills/* https://docs.templatical.com/.well-known/agent-skills/:splat 301',
        ]);
    });
});
