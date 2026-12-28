export default {
    a11y: {
        skipToContent: 'Skip to content',
        switchToLight: 'Switch to light mode',
        switchToDark: 'Switch to dark mode',
        switchToAuto: 'Switch to system theme',
        switchToLanguage: 'Switch language to {language}',
        mobileMenu: 'Navigation menu',
        mainNav: 'Main',
        footerNav: 'Footer',
        codeExample: 'Code example',
    },
    nav: {
        features: 'Features',
        importers: 'Importers',
        changelog: 'Changelog',
        docs: 'Docs',
        playground: 'Playground',
        getStarted: 'Get Started',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
    },
    github: {
        star: 'Star',
        starAction: 'Star Templatical on GitHub',
        starActionWithCount: 'Star Templatical on GitHub — {count} stars',
    },
    heroEditor: {
        error: {
            message: 'Live preview unavailable — open the {playground} instead.',
            playgroundLabel: 'playground',
        },
        previewAlt:
            'Templatical editor: drag-and-drop email builder with toolbar, canvas, and inspector panels',
        mergeTagModal: {
            title: 'Insert merge tag',
            description:
                'Wire the editor to your data via the onRequest callback. Pick one to insert.',
            cancel: 'Cancel',
            close: 'Close',
            demoNote: 'Demo list — your app supplies the real values.',
            consumerInfo:
                'This modal lives in your app, not the SDK. The editor calls onRequest — you fetch tags from your API, render any UI, and resolve with the chosen tag.',
            docsLink: 'Read the docs',
        },
        mergeTags: {
            firstName: { label: 'First name', description: 'Recipient first name' },
            lastName: { label: 'Last name', description: 'Recipient last name' },
            email: { label: 'Email address', description: 'Recipient email' },
            company: { label: 'Company', description: 'Workspace or company name' },
            unsubscribeUrl: {
                label: 'Unsubscribe URL',
                description: 'Generated per-recipient unsubscribe link',
            },
        },
        user: {
            you: 'You',
        },
        demo: {
            templateName: 'November product update',
            eyebrow: 'Wired to a backend',
            description:
                'Some of what you see here — saving, version history, comments, saved blocks, test sends, media, AI and translation — runs on a backend you implement. This demo uses your browser’s session storage and plays recorded AI replies and translations with no model or translation service, so nothing leaves the page.',
            docsLink: 'How the providers work',
            reset: 'Reset demo',
            resetting: 'Resetting…',
        },
        mjml: {
            show: 'Show the MJML',
            hide: 'Hide the MJML',
            heading: 'Rendered output',
            note: 'Rendering to MJML needs no provider at all — it runs in the browser. A render provider is what you add for HTML output, or to move the conversion to your backend.',
            error: 'Could not render the template just now.',
        },
        providerError: {
            dismiss: 'Dismiss',
        },
        seed: {
            reviewerName: 'Sam Okafor',
            threadBody: 'This button is doing the work of the whole email — can it be more direct?',
            replyBody: 'Agreed. Something imperative, and give it the brand colour.',
        },
    },
    footer: {
        groups: {
            product: 'Product',
            resources: 'Resources',
            compare: 'Compare',
        },
        features: 'Features',
        importers: 'Importers',
        faq: 'FAQ',
        changelog: 'Changelog',
        comparisonBeefree: 'vs Beefree SDK',
        comparisonUnlayer: 'vs Unlayer',
        comparisonStripo: 'vs Stripo Plugin',
        comparisonTopol: 'vs Topol Plugin',
        comparisonChamaileon: 'vs Chamaileon SDK',
        comparisonGrapesjs: 'vs GrapesJS',
        comparisonEasyEmailPro: 'vs Easy Email Pro',
        documentation: 'Documentation',
        playground: 'Playground',
        github: 'GitHub',
        privacy: 'Privacy',
        copyright: '© {year} Templatical. Open source under MIT.',
    },
    home: {
        meta: {
            title: 'Templatical — Open-Source Email Editor SDK',
            description:
                'Embed an open-source drag-and-drop email editor in your app — MJML export, merge tags, custom blocks, language versions, an AI assistant on your own model, full theming, and more. Open source, MIT-licensed.',
        },
        hero: {
            headline: 'An open-source drag-and-drop email editor for your app.',
            subheadline:
                'Custom blocks, full theming, merge tags, display conditions, language versions, and an AI assistant on your own model — all built into the SDK. Drop into any app with one init() call.',
            ctaPrimary: 'Open playground',
            ctaSecondary: 'Installation guide',
            copyLabel: 'Copy',
            copiedLabel: 'Copied',
            copyAriaLabel: 'Copy the install command',
            frameworkNote:
                'Works in React, Svelte, Angular, Vue, and vanilla JS — one init() call, zero runtime dependencies.',
            stableLaunch: 'Templatical 1.0: what changed and how to upgrade →',
            countdownLaunch: 'New: countdown blocks →',
            badges: [
                'TypeScript-first',
                'Built on MJML',
                'Open source (MIT)',
                'Framework-neutral',
                'Shadow DOM',
                'No license key',
            ],
        },
        independence: {
            eyebrow: 'Runtime independence',
            headline: 'Nothing to activate. Nothing to revoke.',
            subheadline:
                'No license key, no client ID, no activation call. With init(), the SDK never asks a server which features you are allowed to use — install it once and it keeps working, unchanged, including if this project disappears tomorrow.',
            claims: [
                'No license key or client ID anywhere in the API',
                'No entitlement check — features are never enabled or revoked remotely',
                'No telemetry, no analytics, no usage reporting',
                'Your templates stay in your app until you send them to your own backend',
            ],
            vendors: {
                intro: 'With commercial editor SDKs, the vendor stays in the loop after you ship:',
                items: [
                    {
                        term: 'Domain-bound keys',
                        detail: 'A project ID or API key that works only on the domains you register with the vendor.',
                    },
                    {
                        term: 'Expiring tokens',
                        detail: 'Access tokens minted against the vendor’s servers and refreshed on their schedule.',
                    },
                    {
                        term: 'Metered plans',
                        detail: 'Monthly plans that count users, exports or designed emails, with charges past the limit.',
                    },
                ],
                note: 'Patterns from the commercial editors compared on this site, checked 19 November 2026.',
            },
        },
        ai: {
            eyebrow: 'New · AI kit, MIT',
            headline: 'AI in the editor, on your own model',
            subheadline:
                'Give init() an AI provider and the editor gets the AI assistant, Rewrite, Fix with AI and Write alt text. Your backend calls the model you choose, with your keys and your data-processing terms; the MIT AI kit supplies the wiring.',
            usersTitle: 'For your users',
            // Read with tm(), which returns raw messages.
            features: [
                {
                    name: 'AI assistant',
                    body: 'A chat that edits the template, one undo step per turn. It takes image and PDF attachments, and Import from screenshot or PDF starts an email from a design, with placeholders for pictures.',
                },
                {
                    name: 'Rewrite',
                    body: 'Shorten, expand, change the tone of, fix the grammar in or translate a paragraph from its toolbar, with a preview before anything is replaced.',
                },
                {
                    name: 'Fix with AI',
                    body: 'Fixes lint findings such as vague link text or a missing preheader from the Issues panel, as one undo step.',
                },
                {
                    name: 'Write alt text',
                    body: 'Drafts alt text for one image or for every flagged image at once; nothing is written until you accept it.',
                },
            ],
            tryNote:
                'Try the AI button in the editor above. Its replies are recorded, so no model runs on this page.',
            backendTitle: 'For your backend',
            copyLabel: 'Copy',
            copiedLabel: 'Copied',
            // Read with tm(), which returns raw messages, so braces and "@" are safe here.
            backend: [
                'In the browser, createHttpAiProvider from @templatical/ai-kit/client talks to your backend over a documented REST and server-sent-events wire.',
                'On your server, the kit’s prompts, tool and editing loop run with createAnthropicAdapter, createOpenAiAdapter or createVercelAdapter; any other model plugs in through AiModelAdapter.',
                'Check it with the conformance suites and the eval set before you ship.',
                'The template, its merge tags and the prompts go to the model you call.',
            ],
            ctaPrimary: 'Read the AI guide',
            ctaSecondary: 'All AI options on the features page',
        },
        aiSkill: {
            eyebrow: 'New · Agent Skill, MIT',
            headline: 'Describe the email. Or the integration.',
            subheadline:
                'One open-source Agent Skill, running entirely inside the coding agent you already use. Ask it for an email and it writes, imports, validates and previews a complete template. Ask it about the SDK and it mounts the editor in your app, scaffolds the code, or works out why an integration misbehaves. No backend, no API key, nothing sent to us.',
            authoringLabel: 'Author a template',
            authoringPrompt:
                '“A product-launch email for an outdoors brand — hero image, a short intro, and a Shop now button in forest green.”',
            integrationLabel: 'Wire up the editor',
            integrationPrompt:
                '“Mount the editor in our Next.js admin, point save and load at our own API, and match it to our dark theme.”',
            commandCaption: 'Add it to your coding agent',
            copyLabel: 'Copy',
            copiedLabel: 'Copied',
            installNote:
                'One command. It detects the agents you have installed and writes the skill into the folder each one reads — nothing is added to your project.',
            ctaPrimary: 'Read the skill guide',
            ctaSecondary: 'View the skill on GitHub',
        },
        languages: {
            eyebrow: 'New · Language versions',
            headline: 'Multilingual templates, translated through your own provider',
            subheadline:
                'Give init() a list of languages and authors add language versions of one email: a shared block tree, with each language’s text, property overrides and hidden blocks, and no provider needed. Add a translation provider, any object with a translate method, and Translate fills a version through DeepL, a translation management system or an LLM. The AI kit is optional.',
            builtInTitle: 'Built in',
            builtInNote:
                'With localization alone: no provider, no backend, no extra package. The Beefree, Unlayer and Topol importers keep the source’s languages.',
            // Read with tm(), which returns raw messages, so braces are safe here.
            features: [
                {
                    name: 'Languages',
                    body: 'Add a language, make one the default or remove it. Every version shares the block tree; text, links, images and styling can differ, and a block can be hidden in one language.',
                },
                {
                    name: 'Language bar and badges',
                    body: 'The bar shows the version being edited with its missing and out-of-date counts. A badge on each block says Not translated, Out of date or Merge tags differ, with Keep and a reset to the default language beside it.',
                },
                {
                    name: 'Rendering and checks',
                    body: 'renderToMjml(content, { locale }) renders one language, template-tools validate --locale reports missing and out-of-date text, and strings export and strings import exchange a language as JSON with a translation management system.',
                },
                {
                    name: 'Comments and AI',
                    body: 'Each comment records the language it was written in. With an AI provider, the AI assistant, Rewrite, Fix with AI and Write alt text edit the language on screen.',
                },
            ],
            translateTitle: 'Translate with any service',
            // Read with tm(), which returns raw messages, so braces and "@" are safe here.
            translate: [
                'Translate sends a version’s missing and out-of-date fields to your provider; your backend calls DeepL, a translation management system or an LLM, and returns the fields it translated.',
                'Merge tags, logic tags and your do-not-translate terms travel as numbered placeholders, and the editor applies a field only when every placeholder comes back.',
                'Subject lines aren’t part of the template: translate and store them in your own data. Keep every @templatical/* package on the same version.',
            ],
            tryNote:
                'Try it in the editor at the top of the page: open the language menu, choose Deutsch and run Translate from the language bar. The translations are recorded, so no translation service runs on this page.',
            kitTitle: 'Optional: the AI kit (MIT)',
            kitIntro:
                'Ready-made pieces for the same interface, if your translator is an LLM or you want a tested HTTP route. Translate works without it.',
            // Read with tm(), which returns raw messages, so braces are safe here.
            kit: [
                {
                    name: 'createHttpTranslationProvider',
                    body: 'The browser half of a documented HTTP route, POST /templates/{template}/ai/translate.',
                },
                {
                    name: 'translateFields',
                    body: 'On your server, runs the fields through any AiModelAdapter, checks every placeholder and repairs a failed field once.',
                },
                {
                    name: 'runTranslationConformance',
                    body: 'Checks any provider, yours included, before you ship.',
                },
                {
                    name: 'createMockTranslationProvider',
                    body: 'Recorded answers for demos and tests; the editor at the top of this page uses it.',
                },
            ],
            copyLabel: 'Copy',
            copiedLabel: 'Copied',
            ctaPrimary: 'Read the localization guide',
            ctaSecondary: 'Languages on the features page',
        },
        cta: {
            headline: 'Start building email templates today',
            subheadline: 'Open source under MIT, free to embed and self-host.',
            ctaPrimary: 'Get Started',
            ctaSecondary: 'View on GitHub',
            ctaTertiary: 'Sponsor',
        },
        migration: {
            text: 'Already on a hosted email builder or shipping raw HTML? {count} free, MIT-licensed importers for your existing templates.',
            cta: 'See all importers',
        },
        close: {
            headline: 'Installation: one npm install, one init() call',
            subheadline:
                'One npm install. One init() call. JSON in, MJML out — render anywhere, free.',
            copyLabel: 'Copy',
            copiedLabel: 'Copied',
            ctaPrimary: 'Open playground',
            ctaSecondary: 'Installation guide',
            buildNote:
                'Building an email editor yourself means the drag-and-drop UX, merge tags, Outlook quirks and their upkeep, all before your first template.',
            buildLink: 'See what ships in the SDK',
        },
    },
    features: {
        meta: {
            title: 'Features — Templatical',
            description:
                'Open-source email editor SDK with language versions and Translate, plus accessibility, structure, link, deliverability-pattern and email-client compatibility checks (not inbox placement).',
        },
        hero: {
            eyebrow: 'Open-source SDK',
            headline: 'Email editor features in the MIT-licensed SDK',
            subheadline:
                'The power features, and a clean set of essentials — all included, nothing gated. Portable JSON in, MJML out, no usage tier in the way.',
            pricingPill: 'Open source · MIT · Free to self-host',
        },
        index: {
            heading: 'Everything on this page',
            jump: 'Jump to a feature',
            groupCore: 'In the editor',
            railLabel: 'Feature sections',
            palette: {
                label: 'Jump to a feature',
                placeholder: 'Search features',
                empty: 'Nothing here matches “{query}”.',
                hint: 'Arrow keys to move · Enter to jump · Esc to close',
            },
        },
        examplesLabel: '{title} examples',
        variants: {
            static: 'Static',
            apiBacked: 'API-backed',
            predefined: 'Predefined',
            customPicker: 'Custom picker',
            browserLocal: 'Browser-local',
            tokens: 'Theme tokens',
            brandDefaults: 'Brand defaults',
            fromEditor: 'From the editor',
            headless: 'Headless',
            perRecipient: 'Per recipient',
            audiencePicker: 'Audience picker',
            yourEndpoint: 'Your endpoint',
            restrictedRecipients: 'Restricted recipients',
            yourApi: 'Your API',
            readOnly: 'Read-only',
            composedRestore: 'No atomic restore',
            noRealtime: 'Without realtime',
            modelAdapter: 'Model adapter',
            anyService: 'Any service',
            aiKit: 'AI kit',
            aiKitServer: 'AI kit, server',
        },
        backend: {
            eyebrow: 'Connect your backend',
            headline: 'One key per capability. The same shape. Absent until you pass one.',
            subheadline:
                'Each backend capability is one config key holding methods you implement. Omit a key and the feature is gone — not disabled, and its UI is never downloaded. Pass false instead of a method and the editor hides that control rather than greying it out.',
        },
        templates: {
            eyebrow: 'Persistence',
            title: 'Saving and loading, against your own storage',
            description:
                'Give the editor somewhere to save and it grows the chrome that goes with it: an inline-editable name, a save button, a status indicator, Cmd/Ctrl+S, optional autosave, and a warning before the tab closes with unsaved work.',
            outcome: 'The whole save lifecycle, with your API as the only storage.',
            features: [
                'Three methods are the entire integration — load, create, save',
                'Debounced autosave that pauses during undo, so a redo never races a write',
                'The template id is yours — a database key, a slug, a document id',
                'That id is the join key: version history and comments attach to it',
                'onSaved carries the trigger — manual, autosave, rename, restore or api',
                'A failed save leaves editor state untouched; nothing is marked saved that wasn’t',
                'Omit the key and persist from onChange yourself instead',
            ],
            docsLabel: 'Saving & loading reference',
        },
        versionHistory: {
            eyebrow: 'History',
            title: 'Browse, preview and restore past versions',
            description:
                'A history control in the header steps back through past states, previews one on the canvas with its own banner, and restores it behind a confirmation. Four methods against your own storage.',
            outcome: 'Undo that outlives the session, without building the UI for it.',
            features: [
                'Four-method provider — list, get, create, restore',
                'Content on a listed version is a per-entry hint: hydrate the recent ones, make the rest a round-trip',
                'No atomic restore endpoint? Compose it from get plus save',
                'The confirmation before a restore discards unsaved work is the editor’s job, not yours',
                'Automatic versions belong to whoever implements save — the side that knows what storage costs',
                'Pass create: false and the control disappears rather than greying out',
            ],
            docsLabel: 'Version-history reference',
        },
        comments: {
            eyebrow: 'Review',
            title: 'Threaded review, anchored to blocks',
            description:
                'A review panel with threads and replies, a count badge on every commented block, and resolve/reopen. Five methods, plus a top-level user — because without an author the feature reports itself unavailable rather than writing an anonymous comment.',
            outcome: 'Stakeholder review inside the editor, on your storage and your identities.',
            features: [
                'Five-method provider — list, create, update, delete, setResolved',
                'user.id decides what a session may edit or delete',
                'setResolved takes the target state, not a toggle, so two clicks can’t invert it',
                'Comments anchor to a block, or to the template as a whole',
                'An optional subscribe carries a realtime transport if you have one — and everything works without it',
                'Pass create: false for a read-only review pass',
            ],
            docsLabel: 'Comments reference',
        },
        collaboration: {
            eyebrow: 'Collaboration',
            title: 'Real-time co-editing, over your own backend',
            description:
                'Several people edit one template at once. The editor sends every edit to your backend as a batch of operations, your backend puts the batches in one order, and every open editor applies them in that order. Selecting a block locks it, and the header shows who else has the template open.',
            outcome: 'Live co-editing on your own realtime transport and template store.',
            features: [
                'join, submit, operationsAfter and locks are the contract; locks holds acquire, renew and release, or is false for no block locks',
                'Your backend applies each batch with applyOperations from @templatical/types, the engine the editor runs',
                'A resent batch with a known batchId answers its revision and applies nothing, so retries are safe',
                'Undo and redo send inverse operations; a step that another person’s edit has overtaken is skipped with a notice',
                'Other open editors name an agent’s or the AI’s batches in a notice and outline the blocks they changed',
                'With collaboration on, templates.load also returns the revision, and templates.save receives only a new name',
                'No realtime channel? Edits still go through submit in order, and other people’s edits appear on the next load',
            ],
            docsLabel: 'Collaboration reference',
        },
        customBlocks: {
            eyebrow: 'Extensibility',
            title: 'Custom blocks with API-backed data',
            description:
                'Register your own block types — static templates or live data fetched from your API at preview time. Built in, not bolted on.',
            outcome: 'Ship CRM-aware blocks your team drops in without engineering tickets.',
            features: [
                'Per-field config: text, image, color, select, repeatable arrays',
                'Static template or live API fetch at preview time',
                'Liquid templates with conditionals and built-in filters',
                'Type-safe block factories with full TypeScript types',
            ],
            docsLabel: 'See the block API',
        },
        mergeTags: {
            eyebrow: 'Personalization',
            title: 'Merge tags with pluggable syntax',
            description:
                'Handlebars, Liquid, JS template literals, or your own — with human-readable labels rendered directly on the canvas. No vendor-locked syntax.',
            outcome: 'Build a CRM-aware tag picker in an afternoon, not a sprint.',
            features: [
                'Built-in syntaxes plus a hook for your own',
                'Human-readable labels rendered directly on the canvas',
                'Inline autocomplete — type the syntax opener to surface matching tags',
                'Optional sample values render in previews instead of the label',
                'Optional onRequest hook to swap the picker for your CRM UI',
                'Round-trip safe — JSON stores the canonical token',
            ],
            docsLabel: 'Merge-tag reference',
        },
        displayConditions: {
            eyebrow: 'Targeting',
            title: 'Display conditions',
            description:
                'Show or hide blocks based on recipient attributes, with live preview in the editor. Built in, not a paid add-on.',
            outcome: 'Personalize without bolting on a separate targeting service.',
            features: [
                'Per-block show/hide rules from recipient attributes',
                'Live preview while editing',
                'allowCustom: true lets editors add conditions inline',
                'Wrappers are opaque strings — any syntax your ESP evaluates at send time',
            ],
            docsLabel: 'Conditions guide',
        },
        theming: {
            eyebrow: 'Branding',
            title: 'Theming and brand defaults',
            description:
                '27 OKLch tokens, custom fonts, dark mode, complete theme overrides. Every surface tokenized — and the same init() call sets the defaults every new template and block starts from.',
            outcome: 'The editor looks like your product, and every new block starts on-brand.',
            features: [
                '27 OKLch design tokens covering every surface',
                'Light + dark theme overrides via the same themeOverrides.dark key',
                'Custom fonts via themeOverrides.fontFamily, the --tpl-user-font-family token',
                'Tailwind 4 with `tpl:` prefix — no preflight, no style leaks',
                'Per-block-type defaults: button, divider, spacer, image, social',
                'Template defaults: width, background, font family',
            ],
            docsLabel: 'Theming & defaults reference',
        },
        cssIsolation: {
            eyebrow: 'Isolation',
            title: "Drop into any page — host CSS can't interfere",
            description:
                "The editor mounts inside a Shadow DOM by default. Your app's stylesheets, design system preflight, and CMS template resets stop at the boundary — they never cascade into the toolbar, sidebar, or canvas.",
            outcome:
                'Embed in any framework, CMS, or legacy app — no resets, no !important wars, no surprises after a design-system bump.',
            features: [
                'Shadow DOM mount by default — no host CSS leaks in',
                "Editor styles can't leak out either (tpl: Tailwind prefix in light-DOM mode)",
                'Project your brand across the shadow boundary via --tpl-user-* CSS variables',
                'Opt out with shadowDom: false for light-DOM mount when you need it',
                'Multi-instance safe — each editor gets its own shadow root',
            ],
            docsLabel: 'Style-isolation guide',
        },
        accessibility: {
            eyebrow: 'Linting',
            title: 'Template quality checks before send',
            description:
                'The MIT quality linter checks accessibility, structure, links, deliverability patterns (not inbox placement), and email-client compatibility while you author. The Issues tab lists findings; errors and warnings also have canvas badges.',
            outcome:
                'Catch template issues before send, with a suggestion and reference link for each finding.',
            features: [
                'Accessibility: alt text, contrast, heading order, and touch targets',
                'Structure and links: duplicate IDs, empty sections, unsafe URLs, and staging hosts',
                'Deliverability flags content patterns named by spam filters and mailbox-provider guidelines; it does not predict inbox placement',
                'Caniemail-backed checks of authored pass-through HTML and CSS name affected clients from a dated snapshot',
                'Every issue has a message, suggestion, and reference link; auto-fixes are available where a rule provides one',
                'The Issues tab groups findings by severity; canvas badges mark errors and warnings',
                'In the local editor, Check size measures compiled HTML for Gmail clipping when an HTML compiler is configured',
                'Run lintTemplate headlessly or templatical validate in CI and agents; validate --html adds compiled size',
            ],
            docsLabel: 'Linting reference',
        },
        countdown: {
            eyebrow: 'Countdown',
            title: 'Countdown timers for launches and sales',
            description:
                'Authors drop a countdown into the email and set when it ends. You connect a timer image service through countdown.imageUrl in init(), and the renderer writes that image into the MJML. The SDK ships no image server.',
            outcome:
                'Authors set the end time and the look; your image service draws the timer image the email loads.',
            features: [
                'Appears in the palette once countdown.imageUrl is set',
                'End time set as wall-clock time in an IANA timezone',
                'Colours, digit size and separator are set per block',
                'Day, hour, minute and second labels translate with each language version',
            ],
            docsLabel: 'Countdown guide',
        },
        mediaLibrary: {
            eyebrow: 'Assets',
            title: 'Bring your own media browser',
            description:
                'A single media.onRequest hook lets the editor open your media browser — S3, Cloudinary, your own CMS, anything. No vendor storage, no asset egress fees, no lock-in.',
            outcome: 'Reuse the asset pipeline you already run, end-to-end.',
            features: [
                'One async hook returns { url, alt } — bring any backend',
                'Triggered from image blocks, image fields, and the toolbar',
                'Context-aware accept hint — the editor tells you what it wants',
                'No upload happens through Templatical — your storage, your auth',
                'Wins over a media provider when both are set — the built-in modal never opens',
            ],
            docsLabel: 'Media-library reference',
        },
        savedBlocks: {
            eyebrow: 'Reuse',
            title: 'Saved blocks, in your storage',
            description:
                'Users pick a group of blocks, name it, and drop it into any other template. The editor ships the whole experience — pick session, searchable library, live preview, insert at position. You implement four methods against your own API.',
            outcome: 'A block library your users fill themselves, on your backend.',
            features: [
                'Four-method provider — list, create, update, delete',
                'Pass false instead of a function and the editor hides the control',
                'Per-entry flags lock individual entries as read-only',
                'Free-text categories, derived from whatever the entries carry',
                'Search and category filters run in the editor, not your API',
                'Bundled browser-local provider for demos — one line, no backend',
            ],
            docsLabel: 'Saved-blocks reference',
        },
        agentSkill: {
            eyebrow: 'Agent Skill',
            title: 'One skill for the template and the integration',
            description:
                "An open-source Agent Skill that gives any AI coding agent both halves of the job: writing Templatical templates from a prompt, validated against the block schema before you ever see them, and wiring {'@'}templatical/editor into your own application. It routes each request itself — you never pick a mode. No backend, no API key, nothing sent to us.",
            outcome:
                'A first draft in one sentence — and the integration that ships it, in the same session.',
            features: [
                'Runs on the agent you already use — the model is the inference',
                'One command installs it into every skills-compatible agent on your machine',
                'Every generated template is schema-validated and quality-linted',
                'Live mode previews and hand-edits in the real editor, then reconciles',
                'Dedicated converters for the major email builders — anything else it maps onto the block schema by hand',
                'Mounts the editor in your app: proposes the change first, then checks it against your running dev server',
                'Debugs an integration that misbehaves against a table of verified traps',
            ],
            docsLabel: 'Agent Skill guide',
            prompts: [
                {
                    label: 'From scratch',
                    text: '“A product-launch email for our new Pro tier — hero, three feature callouts, and a button to the changelog.”',
                },
                {
                    label: 'Migrate',
                    text: '“Import this Unlayer export and rebuild the image-only header as real text.”',
                },
                {
                    label: 'Refine live',
                    text: '“Show it live. The CTA is too quiet — make it the accent colour and move it above the fold.”',
                },
                {
                    label: 'Integrate',
                    text: '“Mount the editor in our Next.js admin and point save and load at our own API.”',
                },
                {
                    label: 'Diagnose',
                    text: '“The editor’s dropdowns render behind the modal it’s mounted in. Why?”',
                },
            ],
        },
        logicTags: {
            eyebrow: 'Dynamic content',
            title: 'Loops and conditionals inside the copy',
            description:
                'Register your template language’s control flow — Liquid, Handlebars, whatever you already send — and authors insert it from a picker. Tags render as styled pills in the rich text and pass through to the output untouched.',
            outcome: 'Authors write conditional copy without learning your syntax.',
            features: [
                'Wraps a phrase mid-sentence, where display conditions wrap a whole block',
                'Standalone tags and open/close pairs, grouped in the picker',
                'A pair wraps the current selection — no manual closing tag',
                'Also available in inputs: button text, URLs, alt text',
                'Passes through to the rendered MJML unchanged',
                'Or hand off to your own picker with a single onRequest hook',
            ],
            docsLabel: 'Logic tags reference',
        },
        languages: {
            eyebrow: 'Languages',
            title: 'Language versions in one template',
            description:
                'One template keeps every language of an email: a shared block tree, plus each language’s text, property overrides such as links and images, and hidden blocks. Authors switch versions from the Languages menu, see what is missing or out of date in the language bar and on each block, and the default language’s text stands in wherever a translation is missing.',
            outcome: 'One email to maintain, however many languages it ships in.',
            features: [
                'localization.locales lists the languages authors can add; existing templates need no migration',
                'Structure is shared: adding, moving or deleting a block changes every language',
                'A translation of an older default is Out of date until an author re-translates it, keeps it or uses the default text',
                'renderToMjml(content, { locale }), editor.toHtml({ locale }) and template-tools render --locale render one language, with its lang and dir',
                '@templatical/quality reports localization.untranslated, localization.stale and localization.merge-tags-differ, and template-tools validate --locale runs them in CI',
                'template-tools strings export and strings import exchange a language’s strings as JSON for a translation management system; XLIFF and CSV aren’t supported',
                'The Beefree, Unlayer and Topol importers keep the source’s languages',
                'Comments record their language; version history stays per template, and column structure can’t differ per language',
                'The editor’s own UI language, init({ uiLocale }), is separate from the template’s languages',
            ],
            docsLabel: 'Localized templates guide',
        },
        previewResolution: {
            eyebrow: 'Preview',
            title: 'Previews with real data, resolved by your backend',
            description:
                'The editor recognises merge tags and logic tags — it never evaluates them. Hand it a resolvePreview callback and whatever already renders your sends renders your previews too, with branches taken and data filled in.',
            outcome:
                'A preview that agrees with the delivered email by construction, not by approximation.',
            features: [
                'Your engine, your data, your template language — nothing to reimplement in the browser',
                'Evaluates logic that sample values structurally cannot — conditional branches collapse to the one that applies',
                'Resolves for the selected recipient in the test-email dialog',
                'Display-only — resolved content never reaches getContent(), export, or a send',
                'A resolver outage degrades to the unresolved template and says so, never a blank preview',
                'Never runs while editing — the canvas always shows the tag you inserted',
            ],
            docsLabel: 'Preview-rendering guide',
        },
        testEmail: {
            eyebrow: 'Delivery',
            title: 'Test sends through your own infrastructure',
            description:
                'A user mails themselves the template they are editing — and it leaves from your ESP, your domain, your reputation. The editor owns the trigger, the dialog, the preview, and the sending states. You implement one method.',
            outcome:
                'A real inbox check before anything reaches a campaign, with no vendor in the path.',
            features: [
                'One send method is the entire integration',
                'Omit the key and the feature is absent — no button, none of its code downloaded',
                'The dialog previews exactly what is being sent, desktop or mobile',
                'Display conditions are honoured, so the preview never shows content the recipient won’t get',
                'Restrict the recipient list to reshape the field — free text, read-only, or a picker',
                'Throw with a message and it shows inline; the dialog stays open to retry',
            ],
            docsLabel: 'Test-email reference',
        },
        media: {
            eyebrow: 'Media',
            title: 'A media library, in your own storage',
            description:
                'The editor owns the picker — browse on image fields, video thumbnails and custom-block fields, drag-and-drop upload, crop, folders, search. You own storage. `list` is the only required method; the other nine are yours to enable or withhold, one at a time.',
            outcome: 'A media library your users browse and fill, entirely on your own storage.',
            features: [
                'Ten-member provider — `list` is the only one that can’t be `false`',
                'Browse triggers on image fields, video thumbnails and custom-block image fields',
                'Dropping a file calls `create` directly — the modal never opens, and its listing is untouched',
                'Pass `false` on any mutation and the editor hides that control instead of disabling it',
                'Folders come back as a flat list — the UI trees them via `parentId`',
                'Bundled browser-local provider for demos — one line, no backend',
                '`media.onRequest` is a separate seam, not this store — set both and the callback wins',
            ],
            docsLabel: 'Media reference',
        },
        ai: {
            eyebrow: 'AI',
            title: 'AI in the editor, on your own model',
            description:
                'Pass an AI provider and the editor gains the AI assistant, a chat that edits the template with one undo step per turn and takes image and PDF attachments; Rewrite in the paragraph toolbar, with a Translate preset; Fix with AI on lint findings; and Write alt text for one image or in bulk. Your backend calls the model, with your keys and your data-processing terms.',
            outcome: 'The editor’s AI on the model, keys and terms you already have.',
            features: [
                'From @templatical/ai-kit (MIT): createHttpAiProvider talks to your backend over a documented REST and server-sent-events wire, and the server kit has the prompts, the apply_operations tool and the editing loop for any Fetch-API runtime',
                'Model adapters: createAnthropicAdapter, createOpenAiAdapter (Chat Completions) and createVercelAdapter (an AI SDK model or a gateway model id, run with streamText), from @templatical/ai-kit/adapters/anthropic, /openai and /vercel. Each takes images, PDFs and image URLs; through the Vercel adapter, PDF support depends on your AI SDK provider package',
                'Anthropic and OpenAI take a client you construct, so the adapter reads no environment and holds no keys: an Anthropic client may set its own baseURL, and OpenAI also takes new AzureOpenAI() or any OpenAI-compatible Chat Completions endpoint through baseURL. Each provider SDK is an optional peer: install the one for the adapter you import, and nothing else installs. Any other model plugs in through AiModelAdapter',
                'With attachments on, Import from screenshot or PDF on the empty canvas opens the AI assistant with the files and a prefilled request; nothing sends until the author does',
                'Optional stored history, with Undo and Redo replayed by your backend; without it, the chat lives in memory for the session',
                'Conformance suites check your provider and routes; an eval set measures your model on edits, attachments, lint fixes and alt text',
                'Fix with AI and Write alt text need @templatical/quality with lint on',
                'In a language view, every AI feature edits that language; Rewrite’s Translate preset translates one paragraph, and whole language versions go through the translation provider',
                'The template, its merge tags and the prompts go to the model you call',
            ],
            docsLabel: 'AI reference',
        },
        translation: {
            eyebrow: 'Translation',
            title: 'Translation through your own provider',
            description:
                'Pass a TranslationProvider, any object with a translate method, and the language bar gains Translate. It sends a version’s missing and out-of-date fields to your backend, which can call an LLM, DeepL or a translation management system. Merge tags, logic tags and do-not-translate terms travel as numbered placeholders, and a returned field is applied only when every placeholder comes back.',
            outcome: 'Translation on the service, keys and terms you already have.',
            features: [
                'One method and no extra package: translate(request, signal) returns the fields it translated, and an omitted field keeps its previous value',
                'Translate sends only the gaps, so current translations and manual edits survive; Translate everything again replaces them after a confirmation',
                'Optional, from @templatical/ai-kit (MIT): createHttpTranslationProvider in the browser; readTranslationRequest and translateFields on the server, which run any AiModelAdapter and repair a failed field once',
                'At most 50 fields and 20,000 characters per call; on content_too_large the editor halves the batch and retries',
                'localization.doNotTranslate protects up to 500 terms, such as brand names, with the same exact check',
                'HTML blocks, empty defaults and hidden blocks aren’t sent; translate HTML blocks by hand',
                'The kit also has runTranslationConformance, which checks any provider, and createMockTranslationProvider, which answers from recordings for demos and tests',
                'Subject lines aren’t part of the template: translate them with the same provider and store them in your own data',
                'The fields and the language pair go to the service your backend calls',
            ],
            docsLabel: 'Translation reference',
        },
        mjmlOutput: {
            eyebrow: 'Output',
            title: 'JSON in, MJML out',
            description:
                'Templates are portable JSON you store wherever you like. Output is MJML, rendered by a package you install — in the browser, on your server, in a queue worker. No hosted render service sits in the path.',
            outcome: 'Own the output. Send through any provider, for as long as you like.',
            features: [
                'MJML is an open standard with implementations in several languages',
                'Render in the browser, on your server, or in a background job',
                'Custom blocks resolve through a callback you supply',
                'The renderer makes no network calls of its own — no render API, no per-render pricing',
                'The renderer is MIT-licensed and installed separately',
                'No `render` key needed for `toMjml()` — add one for `toHtml()`, or to move the conversion to your backend',
            ],
            docsLabel: 'How rendering works',
        },
        programmaticTemplates: {
            eyebrow: 'Headless',
            title: 'Build templates without the editor',
            description:
                'Every block type has a factory function in the types package — MIT, no editor, no DOM. Compose a template in a script, seed a starter library, or generate one per customer from your own data.',
            outcome: 'Templates as data, produced by code as easily as by hand.',
            features: [
                'A factory per block type, each with sensible defaults',
                'Factories generate the ids, so content is valid by construction',
                'Runs anywhere — build script, server, queue worker, test',
                'Produces the same JSON the editor reads and writes',
                'MIT-licensed with no runtime dependencies',
            ],
            docsLabel: 'Programmatic templates guide',
        },
        supporting: {
            eyebrow: 'The essentials',
            headline: 'Integration and editing essentials',
            subheadline:
                'Drop-in mount, framework-agnostic, every locale you need. Plus the polish — dark mode, undo/redo, responsive preview.',
        },
        supportingItems: {
            blocks: {
                title: 'Blocks out of the box',
                description:
                    'Twelve block types ready to drag in — title, paragraph, image, button, section, divider, spacer, social icons, menu, table, video, and raw HTML — plus any custom types you register.',
            },
            framework: {
                title: 'Drop-in framework integration',
                description:
                    'One init() call to mount, one to unmount. First-class examples for React, Vue, Svelte, Angular, and vanilla JS.',
            },
            darkMode: {
                title: 'Dark mode',
                description:
                    'First-class dark mode with auto-detect or manual toggle. Both themes are designed, not an afterthought.',
            },
            i18n: {
                title: 'Internationalization',
                description:
                    'Built-in translations for the editor and the media library: English, German, Portuguese (BR), Spanish, Catalan, French, Dutch, Japanese, Danish, Polish, Romanian, Russian and Turkish. Drop in a file for any other language.',
            },
            undoRedo: {
                title: 'Undo / Redo',
                description:
                    'Full history stack. Debounced to group rapid changes into sensible undo steps.',
            },
            responsivePreview: {
                title: 'Responsive preview',
                description:
                    'Toggle desktop, tablet, and mobile viewports to see how every email renders on every device.',
            },
        },
        migration: {
            eyebrow: 'Migration',
            title: 'Already in another editor? Bring your templates with you.',
            description:
                'One importer per source format — hosted editors plus raw HTML and MJML. Free, open-source, MIT, no manual rebuilding and no vendor lock-in.',
            features: [
                'Import saved editor documents directly, no re-export step',
                'Convert raw HTML emails — Mailchimp, SendGrid, hand-coded',
                'Automatic block mapping and style preservation',
                'Every converter reports what needs a manual look',
            ],
            cta: 'See all importers',
        },
        cta: {
            eyebrow: 'Get started',
            headline: 'Pick your starting point.',
            install: {
                title: 'Install the SDK',
                description:
                    'Add the package, mount with one init() call, ship. First-class examples for every major framework.',
                cta: 'Read the install guide',
            },
            migrate: {
                title: 'Migrate your templates',
                description:
                    'Already in a hosted editor — or sitting on a folder of HTML emails? Import them with automatic block mapping, no manual rebuild.',
                cta: 'Browse the importers',
            },
        },
    },
    importers: {
        meta: {
            title: 'Template importers — Templatical',
            description: 'Free, MIT-licensed converters from {importers} into Templatical JSON.',
        },
        hero: {
            eyebrow: 'Migration',
            headline: 'Bring your templates with you.',
            subheadline:
                'Free, MIT-licensed converters — hosted editors plus raw HTML and MJML. Each one reads what your current tool already saved and returns Templatical JSON, alongside a report of anything that needs a manual look.',
        },
        shared: {
            licence: {
                title: 'MIT licensed',
                description:
                    'Every importer is MIT. Use one in a build step, a backend, or a one-off migration script.',
            },
            scoped: {
                title: 'One package per source',
                description:
                    'Install only the converter you need. None of them pulls in the editor.',
            },
            runtime: {
                title: 'Browser or server',
                description:
                    'No DOM and no Node-only APIs. Run one in a migration script, behind an endpoint, or in the browser when a user uploads their export.',
            },
            report: {
                title: 'A report, not just output',
                description:
                    'Each returns your template plus a report marking what converted cleanly, what was approximated, and what fell back to HTML.',
            },
        },
        groups: {
            hosted: {
                title: 'From a hosted editor',
                description:
                    'These read the document your current editor already stores, so there is no rebuild step in between.',
            },
            markup: {
                title: 'From markup',
                description: 'Already holding the email as source? These take it directly.',
            },
        },
        transmuter: {
            label: 'Live conversion',
            tablist: 'Choose a source format',
            sourceCaption: 'What {name} saved',
            sourceCaptionMarkup: '{name} you already wrote',
            targetCaption: 'Templatical JSON',
            pause: 'Pause the conversion',
            play: 'Resume the conversion',
            excerpt: 'Excerpt from a real run of {pkg} against that converter’s own test fixture.',
            report: {
                blocks: '{count} blocks',
                converted: '{count} converted',
                approximated: '{count} approximated',
                htmlFallback: '{count} kept as HTML',
                skipped: '{count} skipped',
                clean: 'No warnings.',
            },
        },
        guideCta: 'Migration guide',
        copyLabel: 'Copy',
        copiedLabel: 'Copied',
        copyAriaLabel: 'Copy the install command for the {name} importer',
        playground: {
            eyebrow: 'Before you install',
            headline: 'Got an export handy?',
            description:
                'The playground runs all {count} converters in your browser, with a tab per source. Drop your file in and see what comes out before adding a package to anything.',
            cta: 'Open the playground',
        },
        missing: {
            eyebrow: 'Something missing',
            headline: 'Using an editor that is not here?',
            description:
                'Open a discussion with a sample export. The converters are MIT and live in the SDK repository — adding one is a contribution like any other.',
            cta: 'Start a discussion',
        },
        footnote: {
            freshness:
                'Converters track the SDK release they ship with. Source editors change their export formats over time — if one of these no longer reads what your editor produces, open an issue and we will fix the converter.',
            trademark:
                '{products} are trademarks of their respective owners. Templatical is not affiliated with, endorsed by, or sponsored by any of them — their names appear here only to identify the source format each converter reads.',
        },
    },
    alternatives: {
        topol: {
            meta: {
                title: 'An open-source Topol Plugin alternative — Templatical',
                description:
                    'A sourced side-by-side comparison: per-user pricing, domain-bound API keys, who runs the editor, and what the output is tied to.',
            },
            hero: {
                eyebrow: 'Comparison',
                headline: 'An open-source alternative to Topol Plugin',
                subheadline:
                    'Both put a drag-and-drop email editor inside your product. The differences that remain are who runs the editor, whether your bill grows with your users, and who owns the output. Everything below is checkable against public sources.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            table: {
                heading: 'Templatical vs Topol Plugin',
                colFeature: 'Feature',
                colThem: 'Topol Plugin',
                colUs: 'Templatical',
                notDocumented: 'Not documented',
                rows: {
                    pricing: {
                        label: 'Pricing',
                        us: 'No fee, on any tier',
                        them: '14-day trial, then $70, $140 or $300 per month',
                    },
                    users: {
                        label: 'End-user limits',
                        us: 'None. The editor does not know or count your users.',
                        them: '50, 100 or 500 users included; additional users are listed at $1.60, $1.40 and $0.70. Topol counts unique userId values within a billing cycle',
                    },
                    domains: {
                        label: 'Domain binding',
                        us: 'None. Run it anywhere.',
                        them: 'The API key is tied to given domains and will not work on another',
                    },
                    hosting: {
                        label: 'Who runs the editor',
                        us: 'You. The editor ships in your bundle and runs in your page',
                        them: 'Topol. The npm package injects their loader script at runtime',
                    },
                    activation: {
                        label: 'Runtime activation',
                        us: 'None. No API key, no domain binding, no call to us.',
                        them: 'An API key, bound to your registered domains',
                    },
                    whiteLabel: {
                        label: 'White-labelling',
                        us: 'Default. No branding to remove.',
                        them: 'Included on every plan',
                    },
                    customBlocks: {
                        label: 'Custom blocks',
                        us: 'Unlimited, defined in your own code',
                        them: 'On the Business plan ($300/mo) and higher',
                    },
                    storage: {
                        label: 'Image storage',
                        us: 'Yours. The editor calls your media.onRequest hook.',
                        them: 'Unlimited, hosted by them; your own cloud storage on higher plans',
                    },
                    frameworks: {
                        label: 'Framework support',
                        us: 'One init() call — React, Vue, Svelte, Angular and vanilla JS',
                        them: 'Official packages for plain JavaScript or TypeScript, React, Vue, Svelte and Angular',
                    },
                    languages: {
                        label: 'Language versions and translation',
                        us: 'Included: language versions in one template, filled by Translate through your own provider (an LLM, DeepL or a translation management system)',
                        them: 'Multilingual templates from the Business plan ($300/mo), with AI Template Translation of a whole template or one block',
                    },
                    source: {
                        label: 'Source access',
                        us: 'Full source in a public repository',
                        them: 'The loader package is Apache-2.0; the editor it loads is not published',
                    },
                    licence: {
                        label: 'Licence',
                        us: 'MIT',
                        them: 'Commercial subscription',
                    },
                    output: {
                        label: 'Output format',
                        us: 'MJML and JSON',
                        them: 'HTML and their own JSON. MJML is their internal renderer, not something you receive',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Best fit',
                headline: 'Which one you should pick',
                subheadline:
                    'The table is the detail; this is the decision. If a reason in the right column is a requirement for you, buy their product — it is the better fit and we would rather you knew.',
                usTitle: 'Choose Templatical if',
                themTitle: 'Choose Topol Plugin if',
                us: {
                    cost: 'You do not want the editor billed per end user. Templatical does not meter them.',
                    domains:
                        'You run the editor on more than one domain, or on domains you cannot register in advance.',
                    ownership:
                        'You want the editor running in your own bundle rather than injected from a vendor loader at runtime.',
                    output: 'You want to own the artifact you export. Templatical hands you MJML, an open standard with an MIT implementation you can run yourself; Topol compiles through MJML internally but hands you HTML and its own JSON.',
                    source: 'You want the full source under MIT, with permission to inspect, modify and distribute it.',
                },
                them: {
                    operated:
                        'You would rather someone else operated the editor, with hosting and uptime handled for you.',
                    storage:
                        'You want image storage bundled in. Topol hosts it for you; Templatical’s media library uses a provider you implement on your own backend.',
                    comments:
                        'You want commenting on templates inside the editor with nothing to build. Topol includes it from the Business plan ($300/mo) up; Templatical ships comments as a provider you implement against your own storage and identities.',
                    templates:
                        'You want a ready-made template library your users can start from on day one.',
                    support:
                        'You want a commercial vendor behind the editor, with email support during business hours, rather than an open-source project.',
                },
            },
            close: {
                headline: 'Try it before you weigh any of this',
                body: 'The playground runs the real editor with no signup. If it does not fit your product, none of the rest matters.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            migration: {
                label: 'Read the Topol migration guide',
            },
            footnote: {
                verified:
                    "Verified on 19 November 2026 against {'@'}topol.io/editor 0.3.0 as published on npm, and the plans listed at topol.io/pricing on that date. Pricing and features change — check their site for current terms. The language versions row was checked on 19 November 2026 against their multilingual templates and template translation documentation and the plans at topol.io/pricing.",
                notDocumented:
                    '“Not documented” means we found no mention of the capability in their public documentation or marketing on the verification date, not that it is impossible to build.',
                trademark:
                    'Topol is a trademark of its respective owner. This page is maintained by Templatical and is neither affiliated with nor endorsed by them.',
                sourcesLabel: 'Sources',
                stale: 'This page is a snapshot, not a standing claim — including what we say Topol Plugin does better. If anything here is out of date or wrong,',
                staleCta: 'open an issue',
            },
        },
        grapesjs: {
            meta: {
                title: 'Templatical vs GrapesJS — email editor or web builder framework',
                description:
                    'A sourced comparison of an open-source email editor SDK and an open-source web builder framework with email plugins.',
            },
            hero: {
                eyebrow: 'Comparison',
                headline: 'Templatical and GrapesJS both publish their source',
                subheadline:
                    'Both are free, open source, run in your own bundle, and can output MJML. The real question is whether you want an email editor or a framework to build one on. Everything below is checkable against public sources.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            table: {
                heading: 'Templatical vs GrapesJS',
                colFeature: 'Feature',
                colThem: 'GrapesJS',
                colUs: 'Templatical',
                notDocumented: 'Not documented',
                rows: {
                    cost: {
                        label: 'Cost',
                        us: 'Free',
                        them: 'Free — the same',
                    },
                    licence: {
                        label: 'Licence',
                        us: 'MIT',
                        them: 'BSD-3-Clause — permissive, like MIT',
                    },
                    runs: {
                        label: 'Who runs the editor',
                        us: 'You, in your own bundle',
                        them: 'You, in your own bundle — the same',
                    },
                    source: {
                        label: 'Source access',
                        us: 'Full source in a public repository',
                        them: 'Full source in a public repository — the same',
                    },
                    builtFor: {
                        label: 'Built for',
                        us: 'Email, and nothing else',
                        them: 'General web building — pages, apps, any HTML document; newsletters are one of its advertised uses',
                    },
                    emailSupport: {
                        label: 'Email support',
                        us: 'Native. The block model is the email model.',
                        them: 'Through grapesjs-mjml — an official plugin from the GrapesJS org, covering 20 MJML components',
                    },
                    output: {
                        label: 'MJML output',
                        us: 'Built in, via the MIT renderer',
                        them: 'Available through the grapesjs-mjml plugin',
                    },
                    mergeTags: {
                        label: 'Merge tags',
                        us: 'Built in — picker, live labels, pluggable syntax',
                        them: 'Yours to build',
                    },
                    conditions: {
                        label: 'Display conditions',
                        us: 'Built in, with live preview',
                        them: 'Yours to build',
                    },
                    savedBlocks: {
                        label: 'Reusable saved blocks',
                        us: 'Built in, over a storage provider you supply',
                        them: 'The Block Manager is a developer-defined palette; end users saving their own groups is yours to build',
                    },
                    testSend: {
                        label: 'Test sending',
                        us: 'Built in, over a provider you supply',
                        them: 'Yours to build',
                    },
                    linting: {
                        label: 'Template quality linting',
                        us: 'MIT quality linter: accessibility, structure, links, deliverability patterns (not inbox placement), and email-client compatibility',
                        them: 'Yours to build',
                    },
                    clientCompat: {
                        label: 'Email-client compatibility',
                        us: 'MJML for generated markup; caniemail checks for authored HTML/CSS; compiled HTML size check for Gmail clipping',
                        them: 'The same, through grapesjs-mjml — it compiles with MJML too',
                    },
                    languages: {
                        label: 'Language versions and translation',
                        us: 'Included: language versions in one template, filled by Translate through your own provider (an LLM, DeepL or a translation management system)',
                        them: 'Yours to build. The I18n module translates the editor’s own interface, not the email content',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Best fit',
                headline: 'Which one you should pick',
                subheadline:
                    'Both are free. This is a question of what you want to spend engineering time on. If a reason in the right column is a requirement for you, use GrapesJS; it is the better fit and we would rather you knew.',
                usTitle: 'Choose Templatical if',
                themTitle: 'Choose GrapesJS if',
                us: {
                    purpose:
                        'You are building an email editor specifically, and want the email-shaped features to already exist.',
                    features:
                        'You want merge tags, display conditions, saved blocks, test sending and accessibility linting without building each one.',
                    previews:
                        'You want email-shaped previews — mobile and desktop, dark mode, merge tags resolved to sample values — rather than a generic canvas preview.',
                    dropIn: 'You want a drop-in init() call rather than a canvas to assemble an editor around.',
                    defaults:
                        'You want email-sensible defaults out of the box rather than a blank framework to configure.',
                },
                them: {
                    scope: 'You need more than email — landing pages, app screens, any HTML document. Templatical does email and nothing else.',
                    freedom:
                        'You want layout freedom beyond MJML and can validate client support for the custom output you build.',
                    licence: 'Your legal policy prefers BSD-3-Clause over MIT.',
                    control:
                        'You want to control the editor framework itself, not consume a finished product.',
                    reuse: 'You already run GrapesJS elsewhere and would rather have one editor across every surface.',
                },
            },
            close: {
                headline: 'On grapesjs-mjml? Bring your templates',
                body: 'If your GrapesJS setup already outputs MJML, that is the format Templatical works in natively — so an evaluation can start from your real designs.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            migration: {
                label: 'Read the MJML migration guide',
            },
            footnote: {
                verified:
                    'Verified on 19 November 2026 against grapesjs 0.23.9 and grapesjs-mjml 1.0.8 as published on npm, and the I18n documentation at grapesjs.com. This page compares the open-source framework; GrapesJS also sells Studio SDK, which has published plans at grapesjs.com/sdk/pricing and is not compared here. Pricing and features change — check their site for current terms.',
                notDocumented:
                    '“Yours to build” means the capability is not provided out of the box, not that it is hard or unsupported — GrapesJS is a framework, and building on it is the point.',
                trademark:
                    'GrapesJS is a trademark of its respective owner. This page is maintained by Templatical and is neither affiliated with nor endorsed by them.',
                sourcesLabel: 'Sources',
                stale: 'This page is a snapshot, not a standing claim — including what we say GrapesJS does better. If anything here is out of date or wrong,',
                staleCta: 'open an issue',
            },
        },
        chamaileon: {
            meta: {
                title: 'An open-source Chamaileon SDK alternative — Templatical',
                description:
                    'A sourced side-by-side comparison: double metering on users and exports, an iframe-hosted editor, mandatory tokens, and what the output is tied to.',
            },
            hero: {
                eyebrow: 'Comparison',
                headline: 'An open-source alternative to Chamaileon SDK',
                subheadline:
                    'Both put a drag-and-drop email editor inside your product. Chamaileon runs its editor in an iframe it serves, meters both your users and your exports, and needs a token to start. Everything below is checkable against public sources.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            table: {
                heading: 'Templatical vs Chamaileon SDK',
                colFeature: 'Feature',
                colThem: 'Chamaileon SDK',
                colUs: 'Templatical',
                notDocumented: 'Not documented',
                rows: {
                    pricing: {
                        label: 'Pricing',
                        us: 'No fee, on any tier',
                        them: 'Free Starter, then Standard from $200/month or Scale from $600/month, plus Enterprise',
                    },
                    metering: {
                        label: 'What is metered',
                        us: 'Nothing. No counter on users, templates or exports.',
                        them: 'Two counters at once — monthly active users and generator calls',
                    },
                    users: {
                        label: 'Monthly active users',
                        us: 'Unlimited',
                        them: '10 on Starter, 200 on Standard, 1,000 on Scale',
                    },
                    exports: {
                        label: 'Export limits',
                        us: 'None. Render as often as you like.',
                        them: 'Generator calls: 100, 500 or 15,000 per month. Each HTML export counts as one, and they budget 2–3 per campaign for review and QA',
                    },
                    mount: {
                        label: 'How it mounts',
                        us: 'In your page, in a shadow root you control',
                        them: 'In an iframe they serve, after fetching config from their servers',
                    },
                    activation: {
                        label: 'Runtime activation',
                        us: 'None. No token, no config fetch, no call to us.',
                        them: 'An access token you mint, refreshed roughly every 24 hours',
                    },
                    whiteLabel: {
                        label: 'White-labelling',
                        us: 'Default. No branding to remove.',
                        them: 'Included on every plan',
                    },
                    headless: {
                        label: 'Headless rendering',
                        us: 'The MIT renderer runs anywhere, with no service and no limit',
                        them: 'Available via their API; each export counts against generator calls',
                    },
                    languages: {
                        label: 'Language versions and translation',
                        us: 'Included: language versions in one template, filled by Translate through your own provider (an LLM, DeepL or a translation management system)',
                        them: 'Not documented. The AI Assistant add-on’s Translate to other language action rewrites the content in place, through a hook you implement',
                    },
                    source: {
                        label: 'Source access',
                        us: 'Full source in a public repository',
                        them: 'The npm shim ships under their own terms; the editor it loads is not published',
                    },
                    licence: {
                        label: 'Licence',
                        us: 'MIT',
                        them: 'Commercial subscription',
                    },
                    countdown: {
                        label: 'Countdown timer',
                        us: 'Yes, with your own image service',
                        them: 'No built-in timer; their guide adds a third-party timer GIF as an image',
                    },
                    output: {
                        label: 'Output format',
                        us: 'MJML and JSON',
                        them: 'HTML and their own JSON',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Best fit',
                headline: 'Which one you should pick',
                subheadline:
                    'The table is the detail; this is the decision. If a reason in the right column is a requirement for you, buy their product — it is the better fit and we would rather you knew.',
                usTitle: 'Choose Templatical if',
                themTitle: 'Choose Chamaileon SDK if',
                us: {
                    metering:
                        'You do not want two meters running — one on how many people open the editor, another on how many times you export.',
                    mount: 'You want the editor in your own page and stylable with your own tokens, rather than inside an iframe served by someone else.',
                    ownership:
                        'You need the editor to start without a token and a config fetch from a third party.',
                    output: 'You want portable output. Templatical exports MJML, an open standard with an MIT implementation you can run yourself.',
                    source: 'You want the full source under MIT, with permission to inspect, modify and distribute it.',
                },
                them: {
                    modular:
                        'You want to embed the pieces separately — editor, preview, gallery, variable editor — rather than one editor component.',
                    brand: 'You manage many brands and want a brand design system enforcing fonts, colours and logos across them.',
                    operated:
                        'You would rather someone else operated the editor, with hosting and uptime handled for you.',
                    gallery:
                        'You want an asset gallery shipped as part of the SDK. Chamaileon has one; Templatical expects you to supply the picker.',
                    support:
                        'You want a commercial vendor with a named technical contact on their Enterprise tier rather than an open-source project.',
                },
            },
            close: {
                headline: 'Try it before you weigh any of this',
                body: 'The playground runs the real editor with no signup. If it does not fit your product, none of the rest matters.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            migration: {
                label: 'Read the Chamaileon migration guide',
            },
            footnote: {
                verified:
                    "Verified on 19 November 2026 against {'@'}chamaileon-sdk/plugins 1.1.5 as published on npm, and the plans listed at chamaileon.io/sdk on that date. Pricing and features change — check their site for current terms. The countdown row was checked on 24 November 2026 against their countdown help page.",

                notDocumented:
                    '“Not documented” means we found no mention of the capability in their public documentation or marketing on the verification date, not that it is impossible to build.',
                trademark:
                    'Chamaileon is a trademark of its respective owner. This page is maintained by Templatical and is neither affiliated with nor endorsed by them.',
                sourcesLabel: 'Sources',
                stale: 'This page is a snapshot, not a standing claim — including what we say Chamaileon SDK does better. If anything here is out of date or wrong,',
                staleCta: 'open an issue',
            },
        },
        stripo: {
            meta: {
                title: 'An open-source Stripo Plugin alternative — Templatical',
                description:
                    'A sourced side-by-side comparison: how Stripo meters usage, what is gated to which plan, who runs the editor, and what the output is tied to.',
            },
            hero: {
                eyebrow: 'Comparison',
                headline: 'An open-source alternative to Stripo Plugin',
                subheadline:
                    'Both put a drag-and-drop email editor inside your product. They differ on who runs the editor, and on what your bill is counted against — Stripo meters the emails your users design. Everything below is checkable against public sources.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            table: {
                heading: 'Templatical vs Stripo Plugin',
                colFeature: 'Feature',
                colThem: 'Stripo Plugin',
                colUs: 'Templatical',
                notDocumented: 'Not documented',
                rows: {
                    pricing: {
                        label: 'Pricing',
                        us: 'No fee, on any tier',
                        them: 'Free, then $100 or $550 per month, plus Enterprise',
                    },
                    metering: {
                        label: 'What is metered',
                        us: 'Nothing. No counter on templates, users or exports.',
                        them: 'Unique emails designed per month: 100 free, 400 on Startup, 15,000 on Business',
                    },
                    overage: {
                        label: 'Going over',
                        us: 'Not applicable',
                        them: '$0.50 per extra unique email on Startup, $0.10 on Business',
                    },
                    branding: {
                        label: 'Branding removal',
                        us: 'Default. No branding to remove.',
                        them: 'From Startup ($100/mo) up; the free plan carries Stripo branding',
                    },
                    customBlocks: {
                        label: 'Custom blocks',
                        us: 'Unlimited, defined in your own code',
                        them: 'From Business ($550/mo) up',
                    },
                    storage: {
                        label: 'Image storage',
                        us: 'Yours. The editor calls your media.onRequest hook.',
                        them: '30 GB free, 200 GB on Startup, unlimited from Business',
                    },
                    hosting: {
                        label: 'Who runs the editor',
                        us: 'You. The editor ships in your bundle and runs in your page',
                        them: 'Stripo. Server components run on their infrastructure; deploying them yourself is an Enterprise option. The editor’s static files can be served from your own CDN',
                    },
                    languages: {
                        label: 'Language versions and translation',
                        us: 'Included: language versions in one template, filled by Translate through your own provider (an LLM, DeepL or a translation management system)',
                        them: 'Not documented for the plugin, whose localization covers its own interface; Stripo documents translation versions for its email app. The plugin’s AI text assistant has a Translate prompt that translates the selected text into English',
                    },
                    source: {
                        label: 'Source access',
                        us: 'Full source in a public repository',
                        them: 'Not published. Stripo publishes the editor’s built static files for self-hosting, not its source',
                    },
                    licence: {
                        label: 'Licence',
                        us: 'MIT',
                        them: 'Commercial subscription',
                    },
                    support: {
                        label: 'Dedicated support',
                        us: 'Community, via GitHub',
                        them: 'Dedicated Slack channel on Enterprise',
                    },
                    countdown: {
                        label: 'Countdown timer',
                        us: 'Yes, with your own image service',
                        them: 'Native Timer block with a Stripo-hosted GIF, metered by monthly opens',
                    },
                    output: {
                        label: 'Output format',
                        us: 'MJML and JSON',
                        them: 'HTML and CSS, exchanged with your platform',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Best fit',
                headline: 'Which one you should pick',
                subheadline:
                    'The table is the detail; this is the decision. If a reason in the right column is a requirement for you, buy their product — it is the better fit and we would rather you knew.',
                usTitle: 'Choose Templatical if',
                themTitle: 'Choose Stripo Plugin if',
                us: {
                    metering:
                        'You do not want a monthly counter on how many emails your users are allowed to design.',
                    cost: 'You want custom blocks and unbranded output without those sitting behind separate paid tiers.',
                    ownership:
                        'You want the editor running in your own bundle without an Enterprise contract to get it there.',
                    output: 'You want portable output. Templatical exports MJML, an open standard with an MIT implementation you can run yourself.',
                    source: 'You want the full source under MIT, with permission to inspect, modify and distribute it.',
                },
                them: {
                    templates:
                        'You want a large ready-made template library and premium designs your users can start from.',
                    operated:
                        'You would rather someone else operated the editor, with hosting and uptime handled for you.',
                    modules:
                        'You want AMP and interactive modules maintained by a vendor rather than built in-house.',
                    tooling:
                        'You want stock images bundled with the editor. Stripo includes them on every plugin plan.',
                    support:
                        'You want a commercial vendor with a dedicated support channel rather than an open-source project.',
                },
            },
            close: {
                headline: 'Try it before you weigh any of this',
                body: 'The playground runs the real editor with no signup. If it does not fit your product, none of the rest matters.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            migration: {
                label: 'Read the Stripo migration guide',
            },
            footnote: {
                verified:
                    'Verified on 19 November 2026 against the plans published at stripo.email and the plan comparison in their support centre. Pricing and features change — check their site for current terms. The language versions row was checked on 19 November 2026 against the plugin documentation at plugin.stripo.email and their support centre. The countdown row was checked on 24 November 2026 against their timer and monthly-opens help pages.',

                notDocumented:
                    '“Not documented” means we found no mention of the capability in their public documentation or marketing on the verification date, not that it is impossible to build.',
                trademark:
                    'Stripo is a trademark of its respective owner. This page is maintained by Templatical and is neither affiliated with nor endorsed by them.',
                sourcesLabel: 'Sources',
                stale: 'This page is a snapshot, not a standing claim — including what we say Stripo Plugin does better. If anything here is out of date or wrong,',
                staleCta: 'open an issue',
            },
        },
        unlayer: {
            meta: {
                title: 'An open-source Unlayer alternative — Templatical',
                description:
                    'A sourced side-by-side comparison: hosting model, per-domain and per-tier caps, output portability, and how to migrate existing Unlayer templates.',
            },
            hero: {
                eyebrow: 'Comparison',
                headline: 'An open-source alternative to Unlayer',
                subheadline:
                    'Both put a drag-and-drop email editor inside your product. They differ on who runs the editor, how far you can extend it before hitting a cap, and whether the output is yours to render. Everything below is checkable against public sources.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            table: {
                heading: 'Templatical vs Unlayer',
                colFeature: 'Feature',
                colThem: 'Unlayer',
                colUs: 'Templatical',
                notDocumented: 'Not documented',
                rows: {
                    pricing: {
                        label: 'Pricing',
                        us: 'No fee, on any tier',
                        them: 'Free tier, then $250, $750 or $2,000 per month, plus Enterprise',
                    },
                    domains: {
                        label: 'Domain limits',
                        us: 'None. Run it on as many domains as you like.',
                        them: '1 domain on Free, 2 on Launch, 3 on Scale and Optimize',
                    },
                    customTools: {
                        label: 'Custom block types',
                        us: 'Unlimited, defined in your own code',
                        them: 'Capped custom tools: 1 on Launch, 3 on Scale, 5 on Optimize',
                    },
                    whiteLabel: {
                        label: 'White-labelling',
                        us: 'Default. No branding to remove.',
                        them: 'From Launch ($250/mo) up',
                    },
                    hosting: {
                        label: 'Who runs the editor',
                        us: 'You. The editor ships in your bundle and runs in your page',
                        them: 'Unlayer. The embed loads the editor from their CDN; self-hosting is an Enterprise option',
                    },
                    activation: {
                        label: 'Runtime activation',
                        us: 'None. No project ID, no domain allowlist, no call to us.',
                        them: 'A project ID with allowlisted domains for production use',
                    },
                    languages: {
                        label: 'Language versions and translation',
                        us: 'Included: language versions in one template, filled by Translate through your own provider (an LLM, DeepL or a translation management system)',
                        them: 'Multi-language templates from the Scale plan ($750/mo): 2 languages per editor, 5 on Optimize, unlimited on Enterprise, the default language included. Their help centre says content does not auto-translate',
                    },
                    source: {
                        label: 'Source access',
                        us: 'Full source in a public repository',
                        them: 'The React wrapper is MIT; the editor it loads is not published',
                    },
                    licence: {
                        label: 'Licence',
                        us: 'MIT',
                        them: 'Commercial subscription',
                    },
                    scope: {
                        label: 'Scope',
                        us: 'Email only',
                        them: 'Email, pages, popups and documents',
                    },
                    amp: {
                        label: 'AMP email',
                        us: 'Not supported, and not planned',
                        them: 'From Optimize ($2,000/mo) up',
                    },
                    countdown: {
                        label: 'Countdown timer',
                        us: 'Yes, with your own image service',
                        them: 'Built-in Timer tool that generates a countdown GIF, on paid plans',
                    },
                    output: {
                        label: 'Output format',
                        us: 'MJML and JSON',
                        them: 'HTML and their own design JSON',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Best fit',
                headline: 'Which one you should pick',
                subheadline:
                    'The table is the detail; this is the decision. If a reason in the right column is a requirement for you, buy their product — it is the better fit and we would rather you knew.',
                usTitle: 'Choose Templatical if',
                themTitle: 'Choose Unlayer if',
                us: {
                    cost: 'You do not want the editor billed by tier or limited by how many domains you run it on.',
                    extensibility:
                        'You expect to add more than a handful of custom block types. Templatical does not cap them; Unlayer’s priced plans allow 1, 3 or 5.',
                    ownership:
                        'You want the editor running in your own bundle without an Enterprise contract to get it there.',
                    output: 'You want portable output. Templatical exports MJML, an open standard with an MIT implementation you can run yourself; an Unlayer template is their design JSON, rendered by their engine.',
                    source: 'You want the full source under MIT, with permission to inspect, modify and distribute it.',
                },
                them: {
                    scope: 'You need pages, popups and documents as well as email. Templatical is email-only and intends to stay that way.',
                    operated:
                        'You would rather someone else operated the editor, with hosting and uptime handled for you.',
                    amp: 'You send AMP email. Templatical has no AMP support and no plans to add it.',
                    tooling:
                        'You want a built-in image editor and stock images. Unlayer includes both from Launch ($250/mo) up.',
                    support:
                        'You want a commercial vendor behind the editor, with a dedicated customer success manager on their Enterprise tier.',
                },
            },
            close: {
                headline: 'Already on Unlayer? Bring your templates',
                body: 'Templatical ships an MIT-licensed converter for Unlayer templates, so an evaluation starts from your real designs rather than a blank canvas.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            migration: {
                label: 'Read the Unlayer migration guide',
            },
            footnote: {
                verified:
                    'Verified on 19 November 2026 against react-email-editor 2.1.3 as published on npm, and the plans listed at unlayer.com on that date. Pricing and features change — check their site for current terms. The countdown row was checked on 24 November 2026 against their Timer documentation.',

                notDocumented:
                    '“Not documented” means we found no mention of the capability in their public documentation or marketing on the verification date, not that it is impossible to build.',
                trademark:
                    'Unlayer is a trademark of its respective owner. This page is maintained by Templatical and is neither affiliated with nor endorsed by them.',
                sourcesLabel: 'Sources',
                stale: 'This page is a snapshot, not a standing claim — including what we say Unlayer does better. If anything here is out of date or wrong,',
                staleCta: 'open an issue',
            },
        },
        beefree: {
            meta: {
                title: 'An open-source Beefree SDK alternative — Templatical',
                description:
                    'A sourced side-by-side comparison: hosting model, per-user pricing, what the editor needs at runtime, and how to migrate existing Beefree templates.',
            },
            hero: {
                eyebrow: 'Comparison',
                headline: 'An open-source alternative to Beefree SDK',
                subheadline:
                    'Both put a drag-and-drop email editor inside your product. They differ on who runs the editor, what it needs to start, and whether your bill grows with your users. Everything below is checkable against public sources.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            table: {
                heading: 'Templatical vs Beefree SDK',
                colFeature: 'Feature',
                colThem: 'Beefree SDK',
                colUs: 'Templatical',
                notDocumented: 'Not documented',
                rows: {
                    pricing: {
                        label: 'Pricing',
                        them: 'Free tier, then Essentials $400, Core $1,200 or Superpowers $3,000 per month, plus Enterprise',
                        us: 'No fee, on any tier',
                    },
                    users: {
                        label: 'End-user limits',
                        them: 'Metered: 10 users on Free, 100 on Essentials, 800 on Core, unlimited above',
                        us: 'None. The editor does not know or count your users.',
                    },
                    hosting: {
                        label: 'Who runs the editor',
                        them: 'Beefree. The npm package loads the editor from their CDN at runtime; self-hosting is an Enterprise option',
                        us: 'You. The editor ships in your bundle and runs in your page',
                    },
                    activation: {
                        label: 'Runtime activation',
                        them: 'Required. Your backend exchanges a client ID and secret for a token that expires in 5 minutes; without it the editor does not start',
                        us: 'None. No credentials, no token, no call to us.',
                    },
                    savedBlocks: {
                        label: 'Reusable saved blocks',
                        them: 'Metered “hosted rows”, absent below Core: 100, 250, then 1,000',
                        us: 'Unlimited, stored wherever you choose',
                    },
                    htmlImport: {
                        label: 'HTML import',
                        them: '$2 per import, or $2,000 per year for unlimited, below the top tiers',
                        us: 'Included, unlimited, MIT-licensed',
                    },
                    languages: {
                        label: 'Language versions and translation',
                        us: 'Included: language versions in one template, filled by Translate through your own provider (an LLM, DeepL or a translation management system)',
                        them: 'Multi-language templates on the Superpowers ($3,000/mo, up to 6 translations per template) and Enterprise (up to 25) plans; a DeepL add-on on the same plans translates them with your own DeepL API key',
                    },
                    source: {
                        label: 'Source access',
                        them: 'The loader package is Apache-2.0; the editor it fetches is not published',
                        us: 'Full source in a public repository',
                    },
                    licence: {
                        label: 'Licence',
                        them: 'Commercial subscription',
                        us: 'MIT',
                    },
                    assets: {
                        label: 'Asset management',
                        them: 'Hosted file manager on every plan; your own storage behind it on paid plans; replacing the picker with your own UI needs the $3,000/mo tier',
                        us: 'A built-in media library on any storage you plug in, or your own picker through the media.onRequest hook — at no tier',
                    },
                    scope: {
                        label: 'Scope',
                        them: 'Email, landing pages and popups',
                        us: 'Email only',
                    },
                    countdown: {
                        label: 'Countdown timer',
                        us: 'Yes, with your own image service',
                        them: 'Partner add-ons from NiftyImages or Sendtric; a third-party subscription may be required',
                    },
                    output: {
                        label: 'Output format',
                        them: 'HTML and JSON',
                        us: 'MJML and JSON',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Best fit',
                headline: 'Which one you should pick',
                subheadline:
                    'The table is the detail; this is the decision. If a reason in the right column is a requirement for you, buy their product — it is the better fit and we would rather you knew.',
                usTitle: 'Choose Templatical if',
                themTitle: 'Choose Beefree SDK if',
                us: {
                    cost: 'You do not want the editor to cost more as you add users. Templatical does not meter them.',
                    runtime:
                        'You need the editor to start without a token from a third party — offline, air-gapped, or simply not dependent on someone else being up.',
                    ownership:
                        'You want the editor running in your own bundle without an Enterprise contract to get it there.',
                    source: 'You want the full source under MIT, with permission to inspect, modify and distribute it.',
                    output: 'You want portable output. Templatical exports MJML, an open standard with an MIT implementation you can run yourself; a Beefree template is their JSON, rendered by their engine.',
                },
                them: {
                    scope: 'You need landing pages and popups as well as email. Templatical is email-only and intends to stay that way.',
                    operated:
                        'You would rather someone else operated the editor. Beefree hosts it, and the npm package loads it from their CDN at runtime.',
                    catalog:
                        'You want Beefree’s Template Catalog API. It is a $2,000/year add-on on Core and included on Superpowers and Enterprise.',
                    support:
                        'You want a commercial vendor with a paid support contract rather than an open-source project.',
                    files: 'You want a file manager out of the box. Beefree ships one on every plan; Templatical’s media library uses a provider you implement on your own backend.',
                },
            },
            close: {
                headline: 'Already on Beefree? Bring your templates',
                body: 'Templatical ships an MIT-licensed converter for Beefree templates, so an evaluation starts from your real designs rather than a blank canvas.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            migration: {
                label: 'Read the Beefree migration guide',
            },
            footnote: {
                verified:
                    "Verified on 19 November 2026 against {'@'}beefree.io/sdk 11.8.0 as published on npm, and the plans listed at developers.beefree.io on that date. Pricing and features change — check their site for current terms. The language versions row was checked on 19 November 2026 against their multi-language templates and DeepL add-on documentation and the plans at developers.beefree.io. The countdown row was checked on 24 November 2026 against their partner add-ons directory.",

                notDocumented:
                    '“Not documented” means we found no mention of the capability in their public documentation or marketing on the verification date, not that it is impossible to build.',
                trademark:
                    'Beefree and Beefree SDK are trademarks of their respective owner. This page is maintained by Templatical and is neither affiliated with nor endorsed by them.',
                sourcesLabel: 'Sources',
                stale: 'This page is a snapshot, not a standing claim — including what we say Beefree SDK does better. If anything here is out of date or wrong,',
                staleCta: 'open an issue',
            },
        },
        easyEmailPro: {
            meta: {
                title: 'An open-source Easy Email Pro alternative — Templatical',
                description:
                    'A sourced side-by-side comparison: licensing, framework support, install footprint, and what each editor does at runtime.',
            },
            hero: {
                eyebrow: 'Comparison',
                headline: 'An open-source alternative to Easy Email Pro',
                subheadline:
                    'Both embed a drag-and-drop email editor in your product, and both output MJML. They differ on licensing, framework lock-in, and what the editor does at runtime. Everything below is checkable against public sources.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            table: {
                heading: 'Templatical vs Easy Email Pro',
                colFeature: 'Feature',
                colThem: 'Easy Email Pro',
                colUs: 'Templatical',
                notDocumented: 'Not documented',
                rows: {
                    licensing: {
                        label: 'Licensing',
                        them: 'Commercial subscription, $99–$499 per month; three plans are listed at a limited-time price, with regular prices up to $799',
                        us: 'MIT. No fee.',
                    },
                    source: {
                        label: 'Source access',
                        them: 'UI code repository on the Enterprise tier',
                        us: 'Full source in a public repository',
                    },
                    framework: {
                        label: 'Framework',
                        them: 'React only',
                        us: 'React, Vue, Svelte, Angular and vanilla JS',
                    },
                    uiFramework: {
                        label: 'UI framework required',
                        them: "Peer dependency on {'@'}arco-design/web-react",
                        us: 'None',
                    },
                    footprint: {
                        label: 'Install footprint',
                        them: 'About 65.7 MB unpacked across four packages',
                        us: '10.3 MB, zero runtime dependencies',
                    },
                    activation: {
                        label: 'Runtime activation',
                        them: 'A client ID gates the feature set, checked at startup and carrying an expiry; features outside your plan raise an error',
                        us: 'None. No license key, no client ID, no activation call.',
                    },
                    agents: {
                        label: 'AI agent support',
                        them: 'Developer MCP Service on the Enterprise tier',
                        us: 'Agent Skill, MIT, included',
                    },
                    linting: {
                        label: 'Template quality linting',
                        them: 'Not documented',
                        us: 'MIT quality linter: accessibility, structure, links, deliverability patterns (not inbox placement), and email-client compatibility',
                    },
                    importers: {
                        label: 'Migration importers',
                        them: 'Unlayer, Beefree and Klaviyo, through the easy-email-pro-migrations package',
                        us: '{count} MIT converters, including one for Easy Email Pro templates',
                    },
                    languages: {
                        label: 'Language versions and translation',
                        us: 'Included: language versions in one template, filled by Translate through your own provider (an LLM, DeepL or a translation management system)',
                        them: 'Not documented. Translate template, on the Enterprise plan, returns a translated copy of the content and subject through a translate callback you supply',
                    },
                    isolation: {
                        label: 'Style isolation',
                        them: 'Not documented',
                        us: 'Shadow DOM by default, both directions',
                    },
                    output: {
                        label: 'Output format',
                        them: 'MJML',
                        us: 'MJML',
                    },
                },
            },
            bestFit: {
                eyebrow: 'Best fit',
                headline: 'Which one you should pick',
                subheadline:
                    'The table is the detail; this is the decision. If a reason in the right column is a requirement for you, buy their product — it is the better fit and we would rather you knew.',
                usTitle: 'Choose Templatical if',
                themTitle: 'Choose Easy Email Pro if',
                us: {
                    framework:
                        'Your app is not React, or you want one integration that survives changing framework later.',
                    cost: 'You want the editor to cost nothing, with no per-seat or per-end-user metering as you grow.',
                    runtime:
                        'You need the editor to run with no license key and no call to a vendor at startup — offline, air-gapped, or simply not dependent on us being around.',
                    source: 'You want the full source under MIT, with permission to inspect, modify and distribute it.',
                },
                them: {
                    react: 'Your product is React, portability is not a concern, and you prefer an idiomatic hooks API to an imperative init() call.',
                    blockStudio:
                        'Your users need to assemble their own blocks visually, without a developer writing code.',
                    amp: 'You send AMP email. Templatical has no AMP support and no plans to add it.',
                    support:
                        'You want a commercial vendor with a paid support contract behind the editor rather than an open-source project.',
                },
            },
            close: {
                headline: 'Try it before you weigh any of this',
                body: 'The playground runs the real editor with no signup. If it does not fit your product, none of the rest matters.',
                ctaPrimary: 'Open playground',
                ctaSecondary: 'Read the docs',
            },
            migration: {
                label: 'Read the Easy Email Pro migration guide',
            },
            footnote: {
                verified:
                    'Verified on 19 November 2026 against easy-email-pro-core, easy-email-pro-editor, easy-email-pro-theme and easy-email-pro-kit, all 1.61.0, as published on npm, and the pricing on the page served at easyemail.pro on that date. Pricing and features change — check their site for current terms.',
                notDocumented:
                    '“Not documented” means we found no mention of the capability in their public documentation or marketing on the verification date, not that it is impossible to build.',
                trademark:
                    'Easy Email Pro is a trademark of its respective owner. This page is maintained by Templatical and is neither affiliated with nor endorsed by them.',
                sourcesLabel: 'Sources',
                stale: 'This page is a snapshot, not a standing claim — including what we say Easy Email Pro does better. If anything here is out of date or wrong,',
                staleCta: 'open an issue',
            },
        },
    },
    faq: {
        meta: {
            title: 'FAQ — Templatical',
            description:
                'Answers about MIT licensing, commercial use, framework support and migration paths.',
        },
        hero: {
            eyebrow: 'FAQ',
            headline: 'Frequently asked questions',
            subheadline: 'MIT licensing, commercial use, framework support and migration paths.',
        },
        items: {
            free: {
                question: 'Is Templatical really free?',
                answer: 'Yes. All Templatical packages are open source under MIT, with no usage caps or per-seat fees.',
            },
            commercial: {
                question: 'Can I use it in commercial products?',
                answer: 'Yes. MIT permits commercial use, including paid SaaS, internal tools, on-premise software and agency builds. Keep the copyright and licence notice.',
            },
            packages: {
                question: 'Which packages are MIT-licensed?',
                answer: 'All published Templatical packages, including editor, core, media library, renderer, types, quality tools, importers and AI kit, are MIT-licensed.',
            },
            branding: {
                question: 'Do I need to display "Powered by Templatical"?',
                answer: "No. The editor renders a small footer credit by default, but it's opt-out — set chrome.branding to false in init() to hide it. There is no forced header logo or other attribution surface in the editor UI.",
            },
            frameworks: {
                question: 'What frameworks are supported?',
                answer: 'Templatical works in React, Svelte, Angular, Vue, and vanilla JS. The published package is fully self-contained — Vue is bundled inside, so consumers install one package with zero peer dependencies and mount the editor with a single init() call into any DOM element.',
            },
            install: {
                question: 'How do I install Templatical?',
                answer: "Run npm install {'@'}templatical/editor and mount the editor with one init() call. To convert templates to MJML, also install {'@'}templatical/renderer; it is optional. The installation guide on docs.templatical.com covers pnpm, yarn, bun and the CDN build.",
            },
            migrate: {
                question: 'How do I migrate from another editor?',
                answer: 'We provide free, MIT-licensed converters for {importers}. They import your existing templates directly and handle block mapping, style preservation, and merge tag conversion automatically — and each returns a report of anything that needs a manual look. The docs carry a migration guide per source format.',
            },
            languages: {
                question: 'Can one template hold several languages?',
                answer: 'Yes. List the languages in the localization option of init() and authors add language versions from the Languages menu: one shared block tree, with each language’s text, property overrides and hidden blocks. A missing translation shows the default language’s text. Translate fills a version through the TranslationProvider you pass as the translation option, which can call an LLM, DeepL or a translation management system, and renderToMjml renders one language when you pass its locale. Subject lines stay with the system that sends the email, and column structure is shared by every language.',
            },
            data: {
                question: 'Where does my template data go?',
                answer: 'Only to your own backend. The SDK runs entirely in the browser — no telemetry, no remote calls, no analytics. A template leaves your app only through a provider you configure: when it is saved, sent as a test, sent with an AI request, which your backend passes to the model you choose, or sent for translation, which your backend passes to the translation service you choose.',
            },
            cssIsolation: {
                question: "Will the editor inherit my app's CSS?",
                answer: "No. The editor mounts inside a Shadow DOM by default, so host stylesheets stop at the boundary. Your body font-family, your design system's box-sizing reset, your framework's preflight — none of them reach the editor. If you want your theme to apply, set --tpl-user-* CSS variables on the container; they inherit across the shadow boundary. You can opt out with shadowDom: false if you need a light-DOM mount.",
            },
            hosted: {
                question: 'How does this compare to a hosted SaaS email builder?',
                answer: 'Hosted builders give you a turnkey editor and a stocked template catalog, but the editor sits behind their pricing — custom blocks, white-label, advanced theming and custom merge-tag syntax usually need a higher tier, and most meter your end users or your exports. Templatical is the embedded, self-hostable opposite: your customers see your brand, nothing is billed per seat, and you ship MJML you can render anywhere. If you mainly want a hosted editor with a large pre-built template library, a SaaS builder will be faster. Sourced side-by-side comparisons with Beefree SDK, Unlayer, Stripo, Topol, Chamaileon, Easy Email Pro and GrapesJS are linked in the footer.',
            },
            paid: {
                question: 'Is there a paid version, and is it required?',
                answer: 'No. The SDK is standalone and MIT-licensed. Every storage feature uses a provider you implement on your own backend; there is no managed backend from Templatical.',
            },
            contact: {
                question: 'How do I get in touch?',
                answer: "For bugs, open an issue; for questions and ideas, open a discussion — both on GitHub, so the answer stays searchable for whoever hits the same thing next. Email hi{'@'}templatical.com for licensing and commercial questions, or anything you would rather not ask in public. Security reports have their own private channels, listed in SECURITY.md.",
            },
        },
        stillAsking: {
            eyebrow: 'Still curious?',
            headline: "Didn't find your answer?",
            description:
                'Ask the community on GitHub Discussions, or start with the installation guide in the docs.',
            discussionsCta: 'Ask on GitHub Discussions',
            docsCta: 'Read the install guide',
        },
    },
    changelog: {
        meta: {
            title: 'Changelog — Templatical',
            description:
                'Every Templatical release: new features, fixes, and breaking changes, with the packages each one touched.',
        },
        hero: {
            eyebrow: 'Changelog',
            headline: 'What shipped, and when',
            subheadline:
                'The latest releases of the current major version, each with the packages it changed — all packages share one version number.',
        },
        levels: {
            major: 'Breaking',
            minor: 'Feature',
            patch: 'Fix',
        },
        latest: 'Latest',
        spine: {
            gap: '{count} days',
        },
        cadence: {
            summary: '{releases} releases in {days}',
            spanDays: '{count} day | {count} days',
            label: 'Release cadence: {releases} releases between {first} and {last}.',
            dayOne: '{date} — 1 release',
            dayMany: '{date} — {count} releases',
        },
        emptyVersion: 'No user-facing changes — released to keep the packages in step.',
        versionNotes: 'Read the full notes for {version}',
        showChanges: 'Show the change | Show the {count} changes',
        showDetails: 'Show details',
        showingLatest:
            'Showing the latest {major}.x release. | Showing the {count} latest {major}.x releases.',
        archive: {
            lead: 'Earlier releases are on the docs archive pages:',
            link: '{major}.x releases',
        },
        fullHistory: {
            eyebrow: 'Every release',
            headline: 'Looking for an older version?',
            description:
                'The docs changelog lists every release with its complete notes: the current major on the main page, earlier majors on their archive pages.',
            docsCta: 'Full changelog',
            releasesCta: 'GitHub Releases',
        },
        unavailable: {
            headline: 'Changelog temporarily unavailable',
            description:
                'The release data could not be loaded when this page was built. The full changelog is always available in the docs.',
            cta: 'Open the docs changelog',
        },
    },
    releaseV1: {
        meta: {
            title: 'Templatical 1.0 release and upgrade guide — Templatical',
            description:
                'Templatical 1.0 is the first stable release of the open-source email editor SDK. From 1.0, a breaking change comes only in a major release. What changed by area, and how to upgrade from 0.x.',
        },
        hero: {
            eyebrow: 'Release',
            headline: 'Templatical 1.0: the first stable release',
            subheadline:
                'Every Templatical package moves to 1.0.0 together. From 1.0, Templatical follows semantic versioning: a breaking change to the public API comes only in a major release.',
            releasedOn: 'Released on {date}.',
        },
        links: {
            migration: 'Migrating from 0.x to 1.0',
            versioning: 'Versioning policy',
            agentSkill: 'Templatical Agent Skill',
        },
        semver: {
            headline: 'What 1.0 means: semantic versioning',
            lead: 'The versioning policy defines the public API and what each kind of release may change in it.',
            points: [
                'A major release (2.0.0) is the only release that removes or renames anything public, makes a field or parameter required, or changes a default or documented behaviour.',
                'A minor release (1.1.0) adds exports, options, events, commands, theme tokens and block types, and quality rules at warning or info severity.',
                'A patch release (1.0.1) fixes bugs and documentation.',
                'Every Templatical package is released at the same version number, even when only one of them changed.',
                'The public API covers the package entries and their types, the init() options and the editor instance, the stored template JSON, the operations wire, the CLI and its JSON output, the --tpl-user-* theme tokens, the quality rule ids, the AI wire and the error codes. The internal entries, CSS classes, the editor’s DOM and the exact markup the renderer emits are not part of it.',
                'A release that changes what a stored field means ships a migration step, and every entry point that loads stored content migrates it on load.',
            ],
            licence: 'Templatical is open source: every package is MIT-licensed.',
        },
        changes: {
            headline: 'What changed in 1.0, by area',
            lead: '1.0 collects the breaking changes held back for the major release. Each area names its main renames; the migration guide maps every change from the old name to the new one.',
            renamesLabel: 'Renamed APIs',
            becomes: 'becomes',
            source: 'Every entry in 1.0, with the packages it changed, is in the',
            sourceLink: 'docs changelog for 1.0.0.',
        },
        areas: {
            templates: {
                title: 'Stored templates and schema versions',
                body: 'Templates carry a required schemaVersion. The editor, the renderer, the linters and the CLI migrate content stored before 1.0 when they load it, so older templates keep loading and rendering, and content written by a newer SDK is refused instead of guessed at. The migration also rewrites two renamed block fields: a section hero’s verticalAlign middle becomes center, and a countdown’s backgroundColor becomes digitBackgroundColor. Code that reads stored JSON without the SDK sees both shapes until each template is saved again, or passes it through migrateTemplate() first.',
            },
            tables: {
                title: 'Rich-text table cells and column spans',
                body: 'A table cell holds inline HTML: bold, italic, links, colours and merge tags, edited with the paragraph toolbar’s inline controls. Cells can span columns through colSpan. Cells stored before 1.0 are converted on load and render the same text.',
            },
            editorOptions: {
                title: 'Editor options',
                body: 'Options for the editor’s own interface are named for it: uiLocale and setUiTheme set the interface language and theme, while getLocale and setLocale stay the template’s content language. Theme overrides move to themeOverrides. The credit, the small-screen notice and the mobile overrides move under chrome, the media picker callback under media, and the remote-change callback under collaboration. The version history provider’s get becomes getContent, lint false replaces the disabled flag, and the header’s darkModeToggle becomes darkPreviewToggle.',
            },
            theming: {
                title: 'Theme tokens',
                body: 'Every theme token ending in -light now ends in -subtle, and the matching ThemeOverrides keys follow, for primary, secondary, success, warning, danger and border. The colours are unchanged. themeOverrides also accepts radius, font family, shadow, ring, overlay and transition keys.',
            },
            errors: {
                title: 'Errors',
                body: 'SdkError and ThrottledError take an options object, and the isNotFound, isUnauthorized and isServerError getters give way to statusCode checks. Refusals that the editor, the renderer, the importers and the providers threw as a plain Error are now an SdkError with a code such as container_not_found, not_ready, render_unavailable or invalid_source.',
            },
            core: {
                title: 'Core API',
                body: 'Core’s placement methods take one object: addBlock, moveBlock, createAndAddBlock and duplicateBlock take a parent and an index, and findBlockLocation returns them. Deleting is named delete throughout: removeBlock becomes deleteBlock, and remove on comments and saved blocks becomes delete. The canvas dark preview is named darkPreview, apart from uiTheme.',
            },
            collaboration: {
                title: 'Collaboration and the operations wire',
                body: 'Every operation batch carries schemaVersion and origin (edit, undo, redo, ai or migration), and backends stamp and echo both. Block locks move under one required locks key, whose acquire, renew and release each take a target object; locks false states a backend without block locks. The refusal codes lock_held and locked_by_others become block_locked and template_locked. A provider’s join receives an AbortSignal, and a collaboration member is keyed by id.',
            },
            ai: {
                title: 'AI wire',
                body: 'The session header is Templatical-Session. The translate route moves under /ai/, the generate route becomes chat and rewrite-text becomes rewrite, and every done event names its kind: turn, rewrite or alt. There is no fallback for the old header, routes or events, so deploy the editor and your AI backend together.',
            },
            importers: {
                title: 'Importers',
                body: 'Every importer returns one shared report type from the types package: each entry has sourceType, blockType, status and an optional note, and customFonts is always present. Importers store colours in one canonical form, lowercase #rrggbb or rgba(), and the Beefree and Unlayer importers also accept JSON text.',
            },
            quality: {
                title: 'Quality checks and the CLI',
                body: 'Lint option categories follow the rule id prefixes (a11y, link, compat), and per-rule overrides live in one rules map keyed by rule id. Every CLI --json result is one envelope with ok, version, data and error, and ok is true exactly when the exit code is 0. validateTemplate returns issues with a rule id and a severity.',
            },
            packages: {
                title: 'Packages and exports',
                body: 'The core package declares Vue’s reactivity package as a peer dependency, so a headless install alongside Vue shares one reactivity instance; editor users install nothing extra. Social block names drop “Icons”, and helpers that only Templatical’s own packages use moved to internal entries, which semantic versioning does not cover.',
            },
        },
        upgrade: {
            headline: 'How to upgrade from 0.x',
            skillLead:
                'The recommended path is the Templatical Agent Skill. Install it in your project:',
            skillUpdate:
                'If it is already installed, update it instead: a copy from before 1.0 does not know the 1.0 changes.',
            skillPrompt:
                'Then ask your coding agent to “upgrade Templatical to 1.0”. The skill reads the migration guide and the changelog, finds each changed name in your code, and proposes the edits with their replacements. It waits for your approval before it changes anything, then checks the result with your app’s typecheck and build, templatical validate on one of your stored templates, and your dev server.',
            rolloutLead:
                'The skill changes code. The rollout order stays your job, and the skill’s proposal names it. For a team that runs its own backend and several editors, the order matters:',
            manual: 'To upgrade by hand, follow the migration guide: it lists every breaking change with its replacement.',
            steps: [
                'Install every Templatical package at the same 1.x version.',
                'Back up stored templates and saved blocks before any 1.0 code writes one: the first save by a 1.0 editor or backend migrates a template to schemaVersion 1, and its table cells become inline HTML that a 0.x editor, renderer or CLI shows as escaped markup.',
                'With collaboration, deploy the editors and the backend’s operations engine and storage together, at a time when no one edits in a 0.x editor. Either order on its own loses edits.',
                'During the rollout, the backend reads a batch without schemaVersion as version 0 and one without origin as edit. Once every editor runs 1.0, it refuses batches that miss either.',
                'Deploy the AI routes and the editor together: the AI wire has no fallback for the old header, routes or done events.',
                'Migrate stored templates only if something reads them without the SDK, such as a backend that validates stored JSON. Otherwise leave them as stored: the SDK migrates them in memory, and a rollback stays possible.',
            ],
        },
    },
    notFound: {
        meta: {
            title: 'Page not found — Templatical',
            description:
                'This page does not exist. The Templatical home page lists everything the site covers.',
        },
        headline: 'Page not found',
        body: 'The page you asked for does not exist or has moved.',
        home: 'Back to the home page',
    },
    privacy: {
        meta: {
            title: 'Privacy notice — Templatical',
            description:
                'How templatical.com handles personal data: hosting, analytics, fonts, the GitHub star count, the editor demo, browser storage and email.',
        },
        headline: 'Privacy notice',
        updated: 'Last updated: {date}',
        intro: {
            scope: 'This notice covers templatical.com only.',
            summary:
                'The site has no accounts, no forms and no cookies. The sections below list every service that receives data when you visit the site or write to us, and what each one receives.',
        },
        sections: {
            controller: {
                title: 'Who is responsible',
                paragraphs: ['The controller under the GDPR is {name}. Email: {email}.'],
            },
            hosting: {
                title: 'Hosting: Cloudflare',
                paragraphs: [
                    'templatical.com is a static site served by Cloudflare Pages. Cloudflare, Inc. (USA) processes data for us under its data processing addendum.',
                    'Every page request carries your IP address, the page address, the time, your browser’s user agent and, if your browser sends it, the page you came from. Cloudflare uses this to deliver the site and to protect it against attacks. It also asks your browser to report failed connections (Network Error Logging); successful requests are not reported. Cloudflare keeps its logs under its own retention rules.',
                    'Cloudflare is certified under the EU-U.S. Data Privacy Framework, so transfers to the USA rely on the European Commission’s adequacy decision (Art. 45 GDPR). The addendum adds Standard Contractual Clauses.',
                    'Legal basis: Art. 6(1)(f) GDPR, our legitimate interest in delivering a fast and secure website.',
                ],
                policy: 'Cloudflare privacy policy',
            },
            analytics: {
                title: 'Analytics: Cloudflare Web Analytics',
                paragraphs: [
                    'We count page views and measure load times with Cloudflare Web Analytics. A script from static.cloudflareinsights.com sends Cloudflare your IP address, the page address, the page you came from, your browser’s user agent and timing data for the page load. It sets no cookies and stores nothing in your browser, and Cloudflare states that it does not fingerprint visitors by IP address or user agent. We see only aggregated figures, such as page views, referring sites, countries and load times.',
                    'Cloudflare processes this for us under the same addendum and transfer basis as the hosting.',
                    'Legal basis: Art. 6(1)(f) GDPR, our legitimate interest in knowing which pages are read and how fast they load. You can object at any time (see Your right to object); content blockers also stop the script.',
                ],
            },
            fonts: {
                title: 'Fonts: Bunny Fonts',
                paragraphs: [
                    'The Geist typeface is loaded from Bunny Fonts (fonts.bunny.net), operated by BunnyWay d.o.o., Ljubljana, Slovenia. Your browser requests the font files directly, so Bunny receives your IP address and user agent. Bunny states that it keeps no logs and does not track visitors. The data stays in the EU.',
                    'Legal basis: Art. 6(1)(f) GDPR, our legitimate interest in consistent typography.',
                ],
                policy: 'Bunny privacy policy',
            },
            github: {
                title: 'GitHub star count',
                paragraphs: [
                    'The GitHub button shows the repository’s current star count. To get it, your browser asks the GitHub API (api.github.com) directly, so GitHub, Inc. (USA) receives your IP address, your user agent and the fact that the request came from templatical.com. What GitHub does with the request is governed by its privacy statement. GitHub is certified under the EU-U.S. Data Privacy Framework (Art. 45 GDPR).',
                    'Legal basis: Art. 6(1)(f) GDPR, our legitimate interest in showing a live figure you can check.',
                ],
                policy: 'GitHub privacy statement',
            },
            demo: {
                title: 'Editor demo: unpkg',
                paragraphs: [
                    'On screens at least 1024px wide, the home page runs the real Templatical editor. Once the demo scrolls into view, its code is loaded from unpkg (unpkg.com), a public, community-run CDN for npm packages, and its stylesheet loads Geist from Bunny Fonts again. Your browser requests these files directly, so unpkg receives your IP address and user agent. We have no contract with unpkg’s operator. On smaller screens you see a picture instead, and nothing is loaded from unpkg.',
                    'What you do in the demo stays in your browser (see Browser storage) and is never sent to us. The seeded countdown loads a sample GIF from our playground host (play.templatical.com), which receives your IP address and user agent. If you add an image by URL, your browser loads it from that address. If you add a YouTube or Vimeo video, the editor shows its preview image, which your browser loads from YouTube (img.youtube.com) or, for Vimeo, from the third-party service vumbnail.com; each receives your IP address and user agent.',
                    'Legal basis: Art. 6(1)(f) GDPR, our legitimate interest in letting you try the actual product at its latest version.',
                ],
            },
            storage: {
                title: 'Browser storage',
                paragraphs: [
                    'The site sets no cookies. It keeps these entries in your browser’s storage, and none of them is sent anywhere:',
                    'These entries are strictly necessary to provide the site as you use it (§ 25(2) no. 2 TDDDG) and contain nothing that identifies you.',
                ],
                items: {
                    theme: 'your theme, stored only once you choose one, until you clear it.',
                    locale: 'your language, stored only once you switch, until you clear it.',
                    stars: 'the star count, for up to an hour; removed when you close the tab.',
                    demo: 'the demo’s template, versions, comments, saved blocks and uploaded images, so a reload keeps your edits; removed when you close the tab.',
                },
            },
            email: {
                title: 'Email',
                paragraphs: [
                    'If you write to {email}, we use your address and message to answer you. The mailbox is hosted by Apple (iCloud Mail, Apple Distribution International Ltd., Cork, Ireland). We delete the conversation once your request is settled, unless the law requires us to keep it.',
                    'Legal basis: Art. 6(1)(f) GDPR, our legitimate interest in answering you, or Art. 6(1)(b) GDPR where you ask about a contract with us.',
                ],
            },
            rights: {
                title: 'Your rights',
                paragraphs: [
                    'You have the right to access the personal data we hold about you (Art. 15 GDPR), to have it corrected (Art. 16) or erased (Art. 17), and to restrict its processing (Art. 18). Write to {email}.',
                    'You do not have to give us any personal data. Without the connection data described under Hosting, though, the site cannot be shown. We make no automated decisions about you and do no profiling.',
                    'You can also complain to a data protection supervisory authority, in particular in the EU member state where you live or work, or where the alleged infringement took place (Art. 77 GDPR).',
                ],
            },
            objection: {
                title: 'Your right to object',
                paragraphs: [
                    'Where we rely on our legitimate interest (Art. 6(1)(f) GDPR), you can object at any time, on grounds relating to your particular situation (Art. 21(1) GDPR). We then stop, unless we can demonstrate compelling legitimate grounds that override your interests, or the processing serves the establishment, exercise or defence of legal claims. Write to {email}.',
                ],
            },
        },
    },
};
