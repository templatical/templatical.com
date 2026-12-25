import { describe, expect, it } from 'vitest';
import heroEditor from '@/components/HeroEditor.vue?raw';
import { HERO_CONTENT } from '@/lib/demo-backend/hero-content';

// The hero loads @templatical/editor unversioned from unpkg, so it runs whatever is
// `latest`. 1.0 renamed these options, and the old names fail silently: no error, the
// credit shows, the UI language is ignored and the dark-mode toggle does nothing.
describe('hero editor on the 1.0 options', () => {
    it('passes uiLocale and chrome.branding to init()', () => {
        expect(heroEditor).toContain('uiLocale: locale.value,');
        expect(heroEditor).toContain('chrome: { branding: false },');
        expect(heroEditor).not.toMatch(/^\s+locale: locale\.value,/m);
        expect(heroEditor).not.toMatch(/^\s+branding: false,/m);
    });

    it('switches the UI theme with setUiTheme', () => {
        expect(heroEditor).toContain("editorInstance?.setUiTheme(dark ? 'dark' : 'light')");
        expect(heroEditor).not.toContain('setTheme');
    });

    it('seeds content at schema version 1', () => {
        expect(HERO_CONTENT.schemaVersion).toBe(1);
    });
});
