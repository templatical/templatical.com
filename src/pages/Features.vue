<script setup lang="ts">
import FeatureIndex from '@/components/FeatureIndex.vue';
import FeatureJump from '@/components/FeatureJump.vue';
import FeatureRail from '@/components/FeatureRail.vue';
import HeroAurora from '@/components/HeroAurora.vue';
import HeroHeadline from '@/components/HeroHeadline.vue';
import RevealOnScroll from '@/components/RevealOnScroll.vue';
import SiteButton from '@/components/SiteButton.vue';
import SiteContainer from '@/components/SiteContainer.vue';
import SiteEyebrow from '@/components/SiteEyebrow.vue';
import SiteSection from '@/components/SiteSection.vue';
import SiteText from '@/components/SiteText.vue';
import { ArrowRight, Check, ChevronRight } from '@lucide/vue';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { featureSectionId, useFeatureNav } from '@/composables/useFeatureNav';
import type { FeatureNavItem } from '@/composables/useFeatureNav';
import { usePageMeta } from '@/composables/usePageMeta';
import { tagTemplateAsHtml } from '@/composables/useShikiHighlight';
import CodeBlock from '@/components/CodeBlock.vue';
import VariantTabs from '@/components/VariantTabs.vue';
import { URLS, localizedUrl } from '@/lib/urls';
import { IMPORTERS } from '@/lib/importers';

const { t, tm, locale, fallbackLocale } = useI18n();

function docsUrl(path: string): string {
    const fallback = String(fallbackLocale.value);
    const prefix = locale.value === fallback ? '' : `/${locale.value}`;
    return `${URLS.docs}${prefix}${path}`;
}

usePageMeta('features.meta.title', 'features.meta.description');

interface CodeVariant {
    label: string;
    code: string;
}
interface PromptExample {
    label: string;
    text: string;
}
interface FeatureSection {
    slug: string;
    eyebrow: string;
    title: string;
    description: string;
    outcome: string;
    features: string[];
    code?: string;
    variants?: CodeVariant[];
    // For features driven by what you say rather than what you configure, the
    // right column shows example prompts instead of a code block.
    prompts?: PromptExample[];
    docsPath: string;
    docsLabel: string;
}
// featureSections and backendSections render through the same section markup
// (see pageSections below), so each entry also carries which alternating
// background it takes within its own group.
interface PageSection extends FeatureSection {
    bgClass: string;
}

const featureSections = computed<FeatureSection[]>(() => [
    {
        slug: 'agent-skill',
        docsPath: '/guide/agent-skill',
        docsLabel: t('features.agentSkill.docsLabel'),
        eyebrow: t('features.agentSkill.eyebrow'),
        title: t('features.agentSkill.title'),
        description: t('features.agentSkill.description'),
        outcome: t('features.agentSkill.outcome'),
        features: tm('features.agentSkill.features') as string[],
        prompts: (tm('features.agentSkill.prompts') as PromptExample[]).map((p) => ({
            label: p.label,
            text: p.text,
        })),
    },
    {
        slug: 'custom-blocks',
        docsPath: '/guide/custom-blocks',
        docsLabel: t('features.customBlocks.docsLabel'),
        eyebrow: t('features.customBlocks.eyebrow'),
        title: t('features.customBlocks.title'),
        description: t('features.customBlocks.description'),
        outcome: t('features.customBlocks.outcome'),
        features: tm('features.customBlocks.features') as string[],
        variants: [
            {
                label: t('features.variants.static'),
                code: `const editor = await init({
  container: '#editor',
  customBlocks: [
    {
      type: 'event-details',
      name: 'Event Details',
      description: 'Date, time, location, and a map link',
      fields: [
        { type: 'text',  key: 'eventName', label: 'Event Name', required: true },
        { type: 'text',  key: 'date',      label: 'Date',       default: 'April 15, 2026' },
        { type: 'text',  key: 'location',  label: 'Location' },
        { type: 'text',  key: 'mapUrl',    label: 'Map Link (optional)' },
        { type: 'color', key: 'accent',    label: 'Accent',     default: '#7c3aed' },
      ],
      template: \`
        <div style="border: 2px solid {{ accent }}; padding: 20px; border-radius: 8px;">
          <h3 style="color: {{ accent }};">{{ eventName }}</h3>
          <p>📅 {{ date }} · 📍 {{ location }}</p>
          {% if mapUrl %}
            <a href="{{ mapUrl }}">View on Map →</a>
          {% endif %}
        </div>
      \`,
    },
  ],
})`,
            },
            {
                label: t('features.variants.apiBacked'),
                code: `const editor = await init({
  container: '#editor',
  customBlocks: [
    {
      type: 'featured-article',
      name: 'Featured Article',
      description: 'Fetches article data from your CMS',
      fields: [
        { type: 'text',     key: 'title',    label: 'Title',    readOnly: true },
        { type: 'textarea', key: 'excerpt',  label: 'Excerpt',  readOnly: true },
        { type: 'image',    key: 'imageUrl', label: 'Cover image' },
        { type: 'text',     key: 'author',   label: 'Author',   readOnly: true },
      ],
      template: \`
        <article style="border: 1px solid #e5e7eb; border-radius: 8px;">
          {% if imageUrl %}
            <img src="{{ imageUrl }}" width="100%" />
          {% endif %}
          <div style="padding: 20px;">
            <h3>{{ title }}</h3>
            <p>{{ excerpt }}</p>
            {% if author %}
              <small>By {{ author }}</small>
            {% endif %}
          </div>
        </article>
      \`,
      dataSource: {
        label: 'Change article',
        async onFetch({ fieldValues }) {
          const res = await fetch(\`/api/articles?category=\${fieldValues.category}\`)
          const articles = await res.json()
          const picked = await openPicker(articles)
          return picked?.data ?? null
        },
      },
    },
  ],
})`,
            },
        ],
    },
    {
        slug: 'merge-tags',
        docsPath: '/guide/merge-tags',
        docsLabel: t('features.mergeTags.docsLabel'),
        eyebrow: t('features.mergeTags.eyebrow'),
        title: t('features.mergeTags.title'),
        description: t('features.mergeTags.description'),
        outcome: t('features.mergeTags.outcome'),
        features: tm('features.mergeTags.features') as string[],
        variants: [
            {
                label: t('features.variants.predefined'),
                code: `const editor = await init({
  container: '#editor',
  mergeTags: {
    syntax: 'liquid',
    // An optional sample is what previews render in place of the label,
    // so a preview reads like a delivered email instead of a list of
    // field names. Set one and a Sample / Label switch appears; set
    // none and the editor behaves exactly as it did before.
    tags: [
      { label: 'First name',      value: '{{first_name}}',  sample: 'Ada' },
      { label: 'Email',           value: '{{email}}',       sample: 'ada@example.com' },
      { label: 'Plan name',       value: '{{plan_name}}',   sample: 'Pro' },
      { label: 'Order ID',        value: '{{order_id}}',    sample: 'A-4417' },
      { label: 'Order total',     value: '{{order_total}}', sample: '$128.00' },
      // No sample — this one keeps its label and its highlight, so the
      // remaining highlights double as a list of what's still missing.
      { label: 'Unsubscribe URL', value: '{{unsubscribe_url}}' },
    ],
  },
})`,
            },
            {
                label: t('features.variants.customPicker'),
                code: `const editor = await init({
  container: '#editor',
  mergeTags: {
    syntax: 'liquid',
    tags: [
      { label: 'First name', value: '{{first_name}}' },
      { label: 'Email',      value: '{{email}}' },
    ],
    // Editor calls onRequest when the user inserts a merge tag.
    // Open your own picker (CRM-aware modal, search, etc.) and
    // resolve with the chosen tag — or null on cancel.
    async onRequest() {
      const picked = await openMergeTagPicker({
        title: 'Select a merge tag',
        groups: ['Contact', 'Account', 'Order'],
        endpoint: '/api/crm/fields',
      })
      return picked ?? null
    },
  },
})`,
            },
        ],
    },
    {
        slug: 'display-conditions',
        docsPath: '/guide/display-conditions',
        docsLabel: t('features.displayConditions.docsLabel'),
        eyebrow: t('features.displayConditions.eyebrow'),
        title: t('features.displayConditions.title'),
        description: t('features.displayConditions.description'),
        outcome: t('features.displayConditions.outcome'),
        features: tm('features.displayConditions.features') as string[],
        code: `const editor = await init({
  container: '#editor',
  displayConditions: {
    conditions: [
      {
        label: 'VIP Partners',
        before: '{% if vip_partner %}',
        after: '{% endif %}',
        group: 'Audience',
        description: 'Show only to VIP partner accounts',
      },
      {
        label: 'Early Bird',
        before: '{% if early_bird %}',
        after: '{% endif %}',
        group: 'Registration',
      },
    ],
    allowCustom: true,
  },
})`,
    },
    {
        slug: 'logic-tags',
        docsPath: '/guide/logic-tags',
        docsLabel: t('features.logicTags.docsLabel'),
        eyebrow: t('features.logicTags.eyebrow'),
        title: t('features.logicTags.title'),
        description: t('features.logicTags.description'),
        outcome: t('features.logicTags.outcome'),
        features: tm('features.logicTags.features') as string[],
        variants: [
            {
                label: t('features.variants.predefined'),
                code: `const editor = await init({
  container: '#editor',
  logicTags: {
    tags: [{ label: 'Else', value: '{% else %}', group: 'Conditions' }],
    pairs: [
      {
        label: 'If VIP',
        before: '{% if customer.vip %}',
        after: '{% endif %}',
        group: 'Conditions',
        description: 'Show the wrapped copy only to VIP customers',
      },
      {
        label: 'Loop items',
        before: '{% for item in order.items %}',
        after: '{% endfor %}',
        group: 'Loops',
      },
    ],
  },
})`,
            },
            {
                label: t('features.variants.customPicker'),
                code: `const editor = await init({
  container: '#editor',
  logicTags: {
    // Open your own picker instead of the built-in one.
    onRequest: async () => {
      const choice = await showMyLogicPicker()
      return choice // LogicTag | LogicPair | null
    },
  },
})`,
            },
        ],
    },
    {
        slug: 'languages',
        docsPath: '/guide/localized-templates',
        docsLabel: t('features.languages.docsLabel'),
        eyebrow: t('features.languages.eyebrow'),
        title: t('features.languages.title'),
        description: t('features.languages.description'),
        outcome: t('features.languages.outcome'),
        features: tm('features.languages.features') as string[],
        code: `const editor = await init({
  container: '#editor',
  // The languages authors can add from the Languages menu.
  // settings.locale stays the template's default.
  localization: {
    locales: ['en', 'de', 'fr'],
    // Masked during Translate and checked on return.
    doNotTranslate: ['Acme'],
  },
})

// Render one language version without switching the view.
const german = await editor.toMjml({ locale: 'de' })`,
    },
    {
        slug: 'preview-resolution',
        docsPath: '/guide/preview-rendering',
        docsLabel: t('features.previewResolution.docsLabel'),
        eyebrow: t('features.previewResolution.eyebrow'),
        title: t('features.previewResolution.title'),
        description: t('features.previewResolution.description'),
        outcome: t('features.previewResolution.outcome'),
        features: tm('features.previewResolution.features') as string[],
        variants: [
            {
                label: t('features.variants.perRecipient'),
                code: `const editor = await init({
  container: '#editor',
  // Called by preview surfaces only — never while editing. The
  // test-email dialog passes the selected address as \`recipient\`;
  // the editor's own preview mode has none.
  resolvePreview: async ({ content, recipient }) => {
    const data = recipient
      ? await fetchSubscriber(recipient)
      : await fetchSampleSubscriber()

    // Whatever renders your sends renders your previews.
    return renderWithMyEngine(content, data)
  },
})`,
            },
            {
                label: t('features.variants.audiencePicker'),
                code: `const editor = await init({
  container: '#editor',
  // The callback is async, so you can open your own UI inside it and
  // resolve once the user has picked — free vs pro, trial vs churned,
  // EU vs US. The preview shows its skeleton while your dialog is open.
  resolvePreview: async ({ content }) => {
    const audience = await openMyAudiencePicker()

    // Dismissed. Returning the template unchanged shows it unresolved.
    if (!audience) return content

    return renderWithMyEngine(content, audience.data)
  },
})`,
            },
        ],
    },
    {
        slug: 'theming',
        docsPath: '/guide/theming',
        docsLabel: t('features.theming.docsLabel'),
        eyebrow: t('features.theming.eyebrow'),
        title: t('features.theming.title'),
        description: t('features.theming.description'),
        outcome: t('features.theming.outcome'),
        features: tm('features.theming.features') as string[],
        variants: [
            {
                label: t('features.variants.tokens'),
                code: `const editor = await init({
  container: '#editor',
  uiTheme: 'auto',
  themeOverrides: {
    primary:    '#0d9488',
    secondary:  '#0ea5e9',
    bg:         '#ffffff',
    radius:     '10px',
    fontFamily: 'Inter, system-ui, sans-serif',
    dark: {
      primary:   '#22d3ee',
      secondary: '#a78bfa',
      bg:        '#0b1220',
    },
  },
})`,
            },
            {
                label: t('features.variants.brandDefaults'),
                code: `const editor = await init({
  container: '#editor',
  // What every newly inserted block starts from.
  blockDefaults: {
    button: {
      backgroundColor: '#0f3460',
      textColor: '#ffffff',
      borderRadius: 2,
      fontSize: 14,
      buttonPadding: { top: 14, right: 28, bottom: 14, left: 28 },
    },
    divider: { color: '#e5e7eb', thickness: 1 },
    spacer: { height: 24 },
    image:  { align: 'center' },
  },
  // And what a brand-new template starts from.
  templateDefaults: {
    width: 640,
    backgroundColor: '#f8f9fa',
    fontFamily: 'Georgia, serif',
  },
})`,
            },
        ],
    },
    {
        slug: 'css-isolation',
        docsPath: '/guide/shadow-dom',
        docsLabel: t('features.cssIsolation.docsLabel'),
        eyebrow: t('features.cssIsolation.eyebrow'),
        title: t('features.cssIsolation.title'),
        description: t('features.cssIsolation.description'),
        outcome: t('features.cssIsolation.outcome'),
        features: tm('features.cssIsolation.features') as string[],
        code: `const editor = await init({
  container: '#editor',
  // Shadow DOM by default — host stylesheets stop at the boundary.
  // Your design system's preflight, *{ box-sizing }, and body font
  // can't cascade into the editor. Set to false for a light-DOM
  // mount if you need to inspect editor nodes from host scripts.
  shadowDom: true,

  // To project your brand across the shadow boundary, set
  // themeOverrides, or --tpl-user-* CSS variables on the container
  // (or any ancestor): they inherit through the shadow root.
  themeOverrides: {
    primary:    '#0d9488',
    fontFamily: 'Inter, system-ui, sans-serif',
    radius:     '10px',
  },
})`,
    },
    {
        slug: 'accessibility',
        docsPath: '/quality/accessibility',
        docsLabel: t('features.accessibility.docsLabel'),
        eyebrow: t('features.accessibility.eyebrow'),
        title: t('features.accessibility.title'),
        description: t('features.accessibility.description'),
        outcome: t('features.accessibility.outcome'),
        features: tm('features.accessibility.features') as string[],
        code: `const editor = await init({
  container: '#editor',
  // Powered by the optional peer @templatical/quality.
  // Lazy-loaded on first use
  lint: {
    // Per-rule severity overrides — 'error' | 'warning' | 'info' | 'off'.
    rules: {
      'a11y.img-missing-alt':          'error',
      'a11y.img-alt-is-filename':      'warning',
      'a11y.link-target-blank-no-rel': 'off',
    },
    a11y: {
      thresholds: {
        minFontSize:      16,
        minTouchTargetPx: 44,
      },
    },
    link: {
      nonProductionHosts: ['*.staging.*', '*.preview.*'],
    },
    // Set any linter to false to skip it entirely — e.g. structure: false.
    // Or pass lint: false to skip every check and never load the package.
  },
})`,
    },
    {
        slug: 'countdown',
        docsPath: '/guide/countdown',
        docsLabel: t('features.countdown.docsLabel'),
        eyebrow: t('features.countdown.eyebrow'),
        title: t('features.countdown.title'),
        description: t('features.countdown.description'),
        outcome: t('features.countdown.outcome'),
        features: tm('features.countdown.features') as string[],
        code: `import { init } from '@templatical/editor'
import '@templatical/editor/style.css'

const container = document.createElement('div')
container.style.height = '100vh'
document.body.append(container)

await init({
  container,
  countdown: {
    imageUrl: () => 'https://play.templatical.com/countdown-sample.gif',
  },
})`,
    },
    {
        slug: 'media-library',
        docsPath: '/guide/images',
        docsLabel: t('features.mediaLibrary.docsLabel'),
        eyebrow: t('features.mediaLibrary.eyebrow'),
        title: t('features.mediaLibrary.title'),
        description: t('features.mediaLibrary.description'),
        outcome: t('features.mediaLibrary.outcome'),
        features: tm('features.mediaLibrary.features') as string[],
        code: `const editor = await init({
  container: '#editor',
  // Editor calls media.onRequest when the user picks an image —
  // open your own asset browser (S3, Cloudinary, your CMS, etc.)
  // and resolve with { url, alt } — or null on cancel.
  media: {
    async onRequest({ accept } = {}) {
      const picked = await openAssetBrowser({
        accept,                 // e.g. ['images']
        endpoint: '/api/assets',
      })
      if (!picked) return null
      return { url: picked.url, alt: picked.alt }
    },
  },
})`,
    },
    {
        slug: 'programmatic-templates',
        docsPath: '/guide/programmatic-templates',
        docsLabel: t('features.programmaticTemplates.docsLabel'),
        eyebrow: t('features.programmaticTemplates.eyebrow'),
        title: t('features.programmaticTemplates.title'),
        description: t('features.programmaticTemplates.description'),
        outcome: t('features.programmaticTemplates.outcome'),
        features: tm('features.programmaticTemplates.features') as string[],
        code: `import {
  createDefaultTemplateContent,
  createTitleBlock,
  createParagraphBlock,
  createButtonBlock,
} from '@templatical/types'

const content = createDefaultTemplateContent()

// Each factory generates its own id, so the result is valid by construction.
content.blocks = [
  createTitleBlock({ content: '<h1>Welcome aboard</h1>' }),
  createParagraphBlock({ content: '<p>Here is what to do first.</p>' }),
  createButtonBlock({ text: 'Open your dashboard', url: 'https://example.com' }),
]

// Feed it to the editor, or straight to the renderer.
await init({ container: '#editor', content })`,
    },
]);

// The provider-backed features, one per config key, grouped under the
// "Connect your backend" band. Each key is optional and independent — passing one grows the
// editor's chrome for that feature; omitting it leaves nothing downloaded.
const backendSections = computed<FeatureSection[]>(() => [
    {
        slug: 'templates',
        docsPath: '/backend/templates',
        docsLabel: t('features.templates.docsLabel'),
        eyebrow: t('features.templates.eyebrow'),
        title: t('features.templates.title'),
        description: t('features.templates.description'),
        outcome: t('features.templates.outcome'),
        features: tm('features.templates.features') as string[],
        variants: [
            {
                label: t('features.variants.yourApi'),
                code: `const editor = await init({
  container: '#editor',
  templates: {
    load: (id) =>
      fetch(\`/api/templates/\${id}\`).then((r) => r.json()),

    create: (input) =>
      fetch('/api/templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      }).then((r) => r.json()),

    save: (id, patch) =>
      fetch(\`/api/templates/\${id}\`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      }).then((r) => r.json()),

    autoSave: true,
    onSaved: (template, { trigger }) => {
      if (trigger === 'manual') router.push(\`/templates/\${template.id}\`)
    },
  },
})

// Opening a template is imperative — your app decides which one.
await editor.load('tpl_123')`,
            },
            {
                label: t('features.variants.readOnly'),
                code: `const editor = await init({
  container: '#editor',
  templates: {
    load: (id) =>
      fetch(\`/api/templates/\${id}\`).then((r) => r.json()),

    // false, not a no-op function: the editor HIDES the save button and
    // the name field rather than rendering them disabled.
    create: false,
    save: false,
  },
})`,
            },
        ],
    },
    {
        slug: 'version-history',
        docsPath: '/backend/version-history',
        docsLabel: t('features.versionHistory.docsLabel'),
        eyebrow: t('features.versionHistory.eyebrow'),
        title: t('features.versionHistory.title'),
        description: t('features.versionHistory.description'),
        outcome: t('features.versionHistory.outcome'),
        features: tm('features.versionHistory.features') as string[],
        variants: [
            {
                label: t('features.variants.yourApi'),
                code: `const editor = await init({
  container: '#editor',
  versionHistory: {
    list: (templateId) =>
      fetch(\`/api/templates/\${templateId}/versions\`).then((r) => r.json()),

    // A listed version can omit content as a cache hint — the editor
    // calls getContent() the first time it's opened, then caches the result.
    getContent: (templateId, versionId) =>
      fetch(\`/api/templates/\${templateId}/versions/\${versionId}\`)
        .then((r) => r.json())
        .then((v) => v.content),

    create: (templateId, content) =>
      fetch(\`/api/templates/\${templateId}/versions\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      }).then((r) => r.json()),

    restore: (templateId, versionId) =>
      fetch(\`/api/templates/\${templateId}/versions/\${versionId}/restore\`, {
        method: 'POST',
      }).then((r) => r.json()),
  },
})`,
            },
            {
                label: t('features.variants.composedRestore'),
                code: `const versionHistory = {
  list: (templateId) =>
    fetch(\`/api/templates/\${templateId}/versions\`).then((r) => r.json()),
  getContent: (templateId, versionId) =>
    fetch(\`/api/templates/\${templateId}/versions/\${versionId}\`)
      .then((r) => r.json())
      .then((v) => v.content),

  // No endpoint of your own to record one on demand — history is only
  // ever what save() writes.
  create: false,

  // No atomic restore endpoint either. Compose it from methods you
  // already have: fetch the old content, then save it as current.
  restore: async (templateId, versionId) => {
    const content = await versionHistory.getContent(templateId, versionId)
    return templates.save(templateId, { content })
  },
}

const editor = await init({ container: '#editor', versionHistory })`,
            },
        ],
    },
    {
        slug: 'comments',
        docsPath: '/backend/comments',
        docsLabel: t('features.comments.docsLabel'),
        eyebrow: t('features.comments.eyebrow'),
        title: t('features.comments.title'),
        description: t('features.comments.description'),
        outcome: t('features.comments.outcome'),
        features: tm('features.comments.features') as string[],
        variants: [
            {
                label: t('features.variants.yourApi'),
                code: `const editor = await init({
  container: '#editor',
  // A top-level key, not part of the provider — presence features will
  // want the same answer. No user, and the panel reports itself
  // unavailable rather than writing an anonymous comment.
  user: { id: currentUser.id, name: currentUser.name },
  comments: {
    list: (templateId) =>
      fetch(\`/api/templates/\${templateId}/comments\`).then((r) => r.json()),

    create: (templateId, input) =>
      fetch(\`/api/templates/\${templateId}/comments\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      }).then((r) => r.json()),

    update: (templateId, commentId, patch) =>
      fetch(\`/api/templates/\${templateId}/comments/\${commentId}\`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      }).then((r) => r.json()),

    delete: (templateId, commentId) =>
      fetch(\`/api/templates/\${templateId}/comments/\${commentId}\`, {
        method: 'DELETE',
      }).then(() => undefined),

    // Takes the target state, not a toggle — two clicks in flight can't
    // leave a thread inverted.
    setResolved: (templateId, commentId, resolved) =>
      fetch(\`/api/templates/\${templateId}/comments/\${commentId}/resolve\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resolved }),
      }).then((r) => r.json()),
  },
})`,
            },
            {
                label: t('features.variants.readOnly'),
                code: `const editor = await init({
  container: '#editor',
  user: { id: currentUser.id, name: currentUser.name },
  comments: {
    list: (templateId) =>
      fetch(\`/api/templates/\${templateId}/comments\`).then((r) => r.json()),

    // false, not a no-op function: the panel hides the reply box and
    // every edit/delete action rather than rendering them disabled.
    create: false,
    update: false,
    delete: false,

    // Resolving is a review action, not authorship — leave it live so a
    // reviewer can still close out threads during a read-only pass.
    setResolved: (templateId, commentId, resolved) =>
      fetch(\`/api/templates/\${templateId}/comments/\${commentId}/resolve\`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resolved }),
      }).then((r) => r.json()),
  },
})`,
            },
        ],
    },
    {
        slug: 'collaboration',
        docsPath: '/backend/collaboration',
        docsLabel: t('features.collaboration.docsLabel'),
        eyebrow: t('features.collaboration.eyebrow'),
        title: t('features.collaboration.title'),
        description: t('features.collaboration.description'),
        outcome: t('features.collaboration.outcome'),
        features: tm('features.collaboration.features') as string[],
        variants: [
            {
                label: t('features.variants.yourApi'),
                code: `let sessionId = ''

const editor = await init({
  container: '#editor',
  user: { id: currentUser.id, name: currentUser.name },
  // With collaboration on, load also returns the template's revision, and
  // save receives only a new name: content arrives through submit.
  templates: myTemplatesProvider,
  collaboration: {
    // Subscribe to the template's events, answer with its revision, locks
    // and members, and call the handlers for everything that follows.
    join: (templateId, session, handlers) => {
      sessionId = session.sessionId
      return myRealtime.join(templateId, session, handlers)
    },

    // api() is your fetch helper. A refusal rejects with the HTTP status as
    // statusCode and the response's code, or it is retried as a network error.
    submit: (templateId, batch) =>
      api(\`/api/templates/\${templateId}/operations\`, {
        method: 'POST',
        headers: { 'X-Session-Id': sessionId },
        body: JSON.stringify(batch),
      }),

    operationsAfter: (templateId, revision) =>
      api(\`/api/templates/\${templateId}/operations?after=\${revision}\`, {
        headers: { 'X-Session-Id': sessionId },
      }),

    // Required: block locks, or false for none. locale is the language a
    // lock covers; absent or null is the default language and structure.
    locks: {
      acquire: ({ templateId, blockId, locale }) =>
        api(\`/api/templates/\${templateId}/locks\`, {
          method: 'POST',
          headers: { 'X-Session-Id': sessionId },
          body: JSON.stringify({ blockId, locale }),
        }),
      renew: ({ templateId, blockId, locale }) =>
        api(\`/api/templates/\${templateId}/locks/\${blockId}\`, {
          method: 'PUT',
          headers: { 'X-Session-Id': sessionId },
          body: JSON.stringify({ locale }),
        }),
      release: async ({ templateId, blockId, locale }) => {
        await fetch(\`/api/templates/\${templateId}/locks/\${blockId}\`, {
          method: 'DELETE',
          headers: { 'X-Session-Id': sessionId },
          body: JSON.stringify({ locale }),
          keepalive: true,
        })
      },
    },
  },
})

await editor.load('tpl_123')`,
            },
            {
                label: t('features.variants.noRealtime'),
                code: `const editor = await init({
  container: '#editor',
  templates: myTemplatesProvider,
  collaboration: {
    // No realtime channel: answer with the revision and no locks or
    // members, and never call a handler. Other people's edits appear the
    // next time the template loads.
    join: async (templateId) => {
      const { revision } = await api(\`/api/templates/\${templateId}\`)
      return { revision, locks: [], members: [], leave: () => {} }
    },
    submit: (templateId, batch) =>
      api(\`/api/templates/\${templateId}/operations\`, {
        method: 'POST',
        body: JSON.stringify(batch),
      }),
    operationsAfter: (templateId, revision) =>
      api(\`/api/templates/\${templateId}/operations?after=\${revision}\`),

    // No block locks: the editor takes none. The key is required.
    locks: false,
  },
})`,
            },
        ],
    },
    {
        slug: 'ai',
        docsPath: '/backend/ai',
        docsLabel: t('features.ai.docsLabel'),
        eyebrow: t('features.ai.eyebrow'),
        title: t('features.ai.title'),
        description: t('features.ai.description'),
        outcome: t('features.ai.outcome'),
        features: tm('features.ai.features') as string[],
        variants: [
            {
                label: t('features.variants.yourEndpoint'),
                code: `import { createHttpAiProvider } from '@templatical/ai-kit/client'

const editor = await init({
  container: '#editor',
  // Every AI request names a template, so the AI button appears once one
  // is loaded.
  templates: myTemplatesProvider,

  // Your backend serves the routes with @templatical/ai-kit/server and
  // calls the model with your keys. Nothing passes through Templatical.
  ai: createHttpAiProvider({ baseUrl: '/api/ai' }),
})

await editor.load('tpl_123')`,
            },
            {
                label: t('features.variants.modelAdapter'),
                code: `import { createAnthropicAdapter } from '@templatical/ai-kit/adapters/anthropic'
import Anthropic from '@anthropic-ai/sdk'

// On your server. You construct the client (new Anthropic() reads
// ANTHROPIC_API_KEY, and may set its own baseURL); the adapter itself reads
// no environment and holds no keys. createOpenAiAdapter takes a client and
// model id the same way; createVercelAdapter takes no client, only an AI SDK
// model or a gateway model id.
export const model = createAnthropicAdapter({
  client: new Anthropic(),
  model: 'claude-opus-5-5',
})

// The kit's editing loop calls it for chat and Fix with AI, as in the
// server guide: runEditingTurn({ request, model, write, signal })`,
            },
        ],
    },
    {
        slug: 'translation',
        docsPath: '/backend/translation',
        docsLabel: t('features.translation.docsLabel'),
        eyebrow: t('features.translation.eyebrow'),
        title: t('features.translation.title'),
        description: t('features.translation.description'),
        outcome: t('features.translation.outcome'),
        features: tm('features.translation.features') as string[],
        variants: [
            {
                label: t('features.variants.anyService'),
                code: `const editor = await init({
  container: '#editor',
  localization: { locales: ['en', 'de'], doNotTranslate: ['Acme'] },

  // Any object with translate(request, signal); no package needed. Your
  // backend calls DeepL, a translation management system or an LLM with
  // your keys. The editor masks merge tags and protected terms before the
  // call and checks every placeholder in the answer.
  translation: {
    async translate(request, signal) {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
        signal,
      })
      if (!res.ok) throw new Error(res.statusText)
      return res.json() // { fields: [{ id, text }] }
    },
  },
})`,
            },
            {
                label: t('features.variants.aiKit'),
                code: `import { createHttpTranslationProvider } from '@templatical/ai-kit/client'

const editor = await init({
  container: '#editor',
  localization: { locales: ['en', 'de'], doNotTranslate: ['Acme'] },

  // Optional: the AI kit's provider for its documented route,
  // POST /api/templates/{template}/ai/translate on your backend.
  translation: createHttpTranslationProvider({ baseUrl: '/api' }),
})`,
            },
            {
                label: t('features.variants.aiKitServer'),
                code: `import {
  aiErrorResponse,
  aiJsonResponse,
  readTranslationRequest,
  translateFields,
} from '@templatical/ai-kit/server'
// Any AiModelAdapter, such as the one on the AI section's tab.
import { model } from './model'

// Mount at POST /templates/{template}/ai/translate, after your own
// authentication and authorization.
export async function handleTranslation(request) {
  try {
    const body = await readTranslationRequest(request)
    const result = await translateFields({
      request: body,
      model,
      signal: request.signal,
    })
    return aiJsonResponse(result)
  } catch (error) {
    if (request.signal.aborted) throw error
    return aiErrorResponse(error)
  }
}`,
            },
        ],
    },
    {
        slug: 'saved-blocks',
        docsPath: '/backend/saved-blocks',
        docsLabel: t('features.savedBlocks.docsLabel'),
        eyebrow: t('features.savedBlocks.eyebrow'),
        title: t('features.savedBlocks.title'),
        description: t('features.savedBlocks.description'),
        outcome: t('features.savedBlocks.outcome'),
        features: tm('features.savedBlocks.features') as string[],
        variants: [
            {
                label: t('features.variants.browserLocal'),
                code: `import { createLocalStorageSavedBlocksProvider } from '@templatical/editor'

const editor = await init({
  container: '#editor',
  // Stores entries in localStorage — no backend, good for demos.
  savedBlocks: createLocalStorageSavedBlocksProvider(),
})`,
            },
            {
                label: t('features.variants.apiBacked'),
                code: `const editor = await init({
  container: '#editor',
  savedBlocks: {
    // Return everything this user may see — scope it per user, team or
    // account here. The editor filters in the browser, so there is no
    // search or category handling to implement.
    list: () => fetch('/api/saved-blocks').then((r) => r.json()),

    create: (input) => post('/api/saved-blocks', input),
    update: (id, patch) => patchJson(\`/api/saved-blocks/\${id}\`, patch),

    // Pass false instead of a function and the editor hides the control
    // rather than letting the user try and fail.
    delete: false,
  },
})`,
            },
        ],
    },
    {
        slug: 'test-email',
        docsPath: '/backend/test-email',
        docsLabel: t('features.testEmail.docsLabel'),
        eyebrow: t('features.testEmail.eyebrow'),
        title: t('features.testEmail.title'),
        description: t('features.testEmail.description'),
        outcome: t('features.testEmail.outcome'),
        features: tm('features.testEmail.features') as string[],
        variants: [
            {
                label: t('features.variants.yourEndpoint'),
                code: `const editor = await init({
  container: '#editor',
  testEmail: {
    // The whole integration. A Test button appears in the header, and
    // the address the user picks is handed to you.
    send: async ({ recipient, content }) => {
      const res = await fetch('/api/test-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipient, content }),
      })

      // Your message reaches the user verbatim — write it for them.
      if (res.status === 429) throw new Error('Too many test emails — try again in a minute.')
      if (!res.ok) throw new Error('Could not send the test email.')
    },
  },
})`,
            },
            {
                label: t('features.variants.restrictedRecipients'),
                code: `const editor = await init({
  container: '#editor',
  testEmail: {
    // One entry renders a read-only field, several render a picker, an
    // empty array hides the feature. It constrains the picker, nothing
    // more — validate the recipient on your server every time.
    allowedRecipients: [currentUser.email, 'qa@acme.com'],

    // Adds a rendered \`mjml\` string to the payload so your endpoint
    // doesn't have to render one. Needs the optional renderer package.
    includeMjml: true,

    send: async ({ recipient, mjml }) => {
      await postJson('/api/test-email', { recipient, mjml })
    },
  },
})`,
            },
        ],
    },
    {
        slug: 'media',
        docsPath: '/backend/media',
        docsLabel: t('features.media.docsLabel'),
        eyebrow: t('features.media.eyebrow'),
        title: t('features.media.title'),
        description: t('features.media.description'),
        outcome: t('features.media.outcome'),
        features: tm('features.media.features') as string[],
        variants: [
            {
                label: t('features.variants.browserLocal'),
                code: `import { createLocalStorageMediaProvider } from '@templatical/editor'

const editor = await init({
  container: '#editor',
  // Stores entries in localStorage — no backend, good for demos. Folders,
  // replace, import, usage, frequently-used and quota are all false.
  media: createLocalStorageMediaProvider(),
})`,
            },
            {
                label: t('features.variants.yourApi'),
                code: `const editor = await init({
  container: '#editor',
  media: {
    list: (params) => {
      const query = new URLSearchParams()
      if (params?.search) query.set('search', params.search)
      if (params?.cursor) query.set('cursor', params.cursor)
      if (params?.folderId) query.set('folderId', params.folderId)
      if (params?.category) query.set('category', params.category)
      return fetch(\`/api/media?\${query}\`).then((r) => r.json())
    },

    create: (input) => {
      const body = new FormData()
      body.append('file', input.file)
      if (input.folderId) body.append('folderId', input.folderId)
      return fetch('/api/media', { method: 'POST', body }).then((r) => r.json())
    },

    update: (id, patch) =>
      fetch(\`/api/media/\${id}\`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      }).then((r) => r.json()),

    delete: (ids) =>
      fetch('/api/media', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids }),
      }).then(() => undefined),

    // No folders, replace or import in this gallery — false hides each
    // control instead of rendering it disabled.
    folders: false,
    replace: false,
    importFromUrl: false,
    checkUsage: false,
    frequentlyUsed: false,
    storage: false,
  },
})`,
            },
            {
                label: t('features.variants.readOnly'),
                code: `const editor = await init({
  container: '#editor',
  media: {
    // Every mutation false: a curated gallery users browse, search and
    // pick from — list is the one member that can't be disabled.
    list: () => fetch('/api/media').then((r) => r.json()),
    create: false,
    update: false,
    delete: false,
    folders: false,
    replace: false,
    importFromUrl: false,
    checkUsage: false,
    frequentlyUsed: false,
    storage: false,
  },
})`,
            },
        ],
    },
    {
        slug: 'mjml-output',
        docsPath: '/backend/render',
        docsLabel: t('features.mjmlOutput.docsLabel'),
        eyebrow: t('features.mjmlOutput.eyebrow'),
        title: t('features.mjmlOutput.title'),
        description: t('features.mjmlOutput.description'),
        outcome: t('features.mjmlOutput.outcome'),
        features: tm('features.mjmlOutput.features') as string[],
        variants: [
            {
                label: t('features.variants.fromEditor'),
                code: `const editor = await init({ container: '#editor' })

// Loads the renderer on first call — custom blocks resolve automatically.
const mjml = await editor.toMjml()

// Compile MJML to HTML with whichever MJML library you prefer.
const { html } = mjml2html(mjml)`,
            },
            {
                label: t('features.variants.headless'),
                code: `import { renderToMjml } from '@templatical/renderer'

// No editor involved — render stored JSON on your server.
const mjml = await renderToMjml(templateContent, {
  renderCustomBlock: myCustomBlockRenderer,
})`,
            },
            {
                label: t('features.variants.yourEndpoint'),
                code: `const editor = await init({
  container: '#editor',
  render: {
    // The SDK still renders the template to MJML in the browser and
    // hands it to your endpoint — you only need to compile it to HTML.
    compileMjml: async (mjml) => {
      const res = await fetch('/api/mjml', { method: 'POST', body: mjml })
      return res.text()
    },
  },
})

const html = await editor.toHtml()`,
            },
        ],
    },
]);

// Both section loops render through one shared block (see the template):
// each entry is stamped with the alternating background it takes within
// its own group, then the two groups are concatenated for a single v-for.
// pageSections[backendBandIndex] is always 'templates' — the band header
// renders immediately before it.
function withBgClass(sections: FeatureSection[]): PageSection[] {
    return sections.map((section, idx) => ({
        ...section,
        bgClass:
            idx % 2 === 0 ? 'bg-white dark:bg-neutral-950' : 'bg-neutral-50 dark:bg-neutral-900',
    }));
}

const pageSections = computed<PageSection[]>(() => [
    ...withBgClass(featureSections.value),
    ...withBgClass(backendSections.value),
]);
const backendBandIndex = computed(() => featureSections.value.length);

const activeVariant = ref<Record<string, number>>({});
const variantDirection = ref<Record<string, 1 | -1>>({});

function variantIndex(slug: string): number {
    return activeVariant.value[slug] ?? 0;
}
function selectVariant(slug: string, idx: number) {
    const prev = variantIndex(slug);
    if (idx === prev) return;
    variantDirection.value[slug] = idx > prev ? 1 : -1;
    activeVariant.value[slug] = idx;
}
function variantAnimClass(slug: string): string {
    return (variantDirection.value[slug] ?? 1) === 1
        ? 'motion-safe:animate-tab-in-right'
        : 'motion-safe:animate-tab-in-left';
}

const supportingItemKeys = [
    'blocks',
    'framework',
    'darkMode',
    'i18n',
    'undoRedo',
    'responsivePreview',
] as const;

// Names only, no per-importer links: /importers owns the detail, and this page would
// otherwise be a second list to keep in step. The run still names all eight so someone
// scanning for their own editor gets an answer without a click. Both come from the
// shared list, so a ninth importer needs no edit here.
const importerNames = IMPORTERS.map((importer) => importer.name);

// Every navigation surface on this page — the index band, the rail, the jump
// palette — reads this one list, and this list is `pageSections` itself. A
// nineteenth section is one entry in `featureSections` or `backendSections`
// and nothing else: it gets an anchor, an index row, a rail tick and a palette
// entry with no edit here and no locale edit in either language. The same
// single-source rule `IMPORTERS` enforces for the converters, for the same
// reason — the page used to state counts that nothing kept honest.
const navItems = computed<FeatureNavItem[]>(() =>
    pageSections.value.map((section, idx) => ({
        slug: section.slug,
        eyebrow: section.eyebrow,
        title: section.title,
        group: idx < backendBandIndex.value ? 'core' : 'backend',
        keywords: section.features,
    })),
);

const sectionStack = ref<HTMLElement | null>(null);
const { activeSlug, progress, stackInView, paletteOpen, shortcutLabel, jumpTo } = useFeatureNav(
    navItems,
    sectionStack,
);
</script>

<template>
    <div>
        <section class="relative -mt-21 bg-white pt-37 pb-28 sm:pt-41 sm:pb-40 dark:bg-neutral-950">
            <HeroAurora
                root-class="inset-x-0 top-0 -bottom-40"
                fade-class="bg-gradient-to-b from-transparent from-55% to-white dark:to-neutral-950"
            />
            <SiteContainer class="relative">
                <div class="flex max-w-2xl flex-col gap-6">
                    <div class="flex flex-col gap-2">
                        <SiteEyebrow>
                            {{ t('features.hero.eyebrow') }}
                        </SiteEyebrow>
                        <HeroHeadline :text="t('features.hero.headline')" as="h1" />
                    </div>
                    <SiteText class="text-pretty">
                        <p>{{ t('features.hero.subheadline') }}</p>
                    </SiteText>
                    <div
                        class="inline-flex w-fit items-center gap-2 rounded-full border border-neutral-200 bg-white/60 px-3 py-1 text-xs/5 font-medium text-neutral-700 backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-300"
                    >
                        <span class="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                        {{ t('features.hero.pricingPill') }}
                    </div>
                </div>
            </SiteContainer>
        </section>

        <FeatureIndex
            :items="navItems"
            :jump="jumpTo"
            :shortcut-label="shortcutLabel"
            :open-palette="() => (paletteOpen = true)"
        />

        <div ref="sectionStack">
            <template v-for="(section, idx) in pageSections" :key="section.slug">
                <!-- Band header for the provider-backed sections below — lands
             immediately before the first one ('templates'). Copies the
             features.supporting band's own eyebrow/headline/subheadline
             shorthand so the heading compiles to an h2 (SiteSection's
             default headlineAs), not a second h1. -->
                <SiteSection
                    v-if="idx === backendBandIndex"
                    :eyebrow="t('features.backend.eyebrow')"
                    :headline="t('features.backend.headline')"
                    :subheadline="t('features.backend.subheadline')"
                    bg="gray"
                />
                <section
                    :id="featureSectionId(section.slug)"
                    :data-feature-slug="section.slug"
                    :class="['py-20 lg:py-28', section.bgClass]"
                >
                    <div class="mx-auto w-full max-w-2xl px-6 md:max-w-3xl lg:max-w-7xl lg:px-10">
                        <RevealOnScroll>
                            <div
                                data-feature-grid
                                class="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start lg:gap-16"
                            >
                                <!-- `lg:items-start` stays: a grid item's containing
                                 block is its grid AREA, not its own shrink-to-fit
                                 box, so `position: sticky` still gets the full row
                                 height to travel in. Verified in the browser before
                                 relying on it. -->
                                <div class="feature-col flex flex-col gap-5">
                                    <div class="text-sm/7 font-semibold text-primary-text">
                                        {{ section.eyebrow }}
                                    </div>
                                    <!-- tabindex="-1" so a jump can land focus here: a
                                     keyboard reader continues from the section
                                     they asked for, and a screen reader
                                     announces it. No outline override — the
                                     browser's focus-visible heuristic already
                                     rings it after a keyboard jump and stays
                                     quiet after a mouse click. -->
                                    <h2
                                        data-feature-heading
                                        tabindex="-1"
                                        class="font-display text-3xl/10 tracking-tight text-pretty text-neutral-950 sm:text-4xl/12 dark:text-white"
                                    >
                                        {{ section.title }}
                                    </h2>
                                    <p class="text-base/7 text-neutral-700 dark:text-neutral-400">
                                        {{ section.description }}
                                    </p>
                                    <p
                                        class="text-base/7 font-medium text-neutral-950 dark:text-white"
                                    >
                                        {{ section.outcome }}
                                    </p>
                                    <ul class="mt-2 flex flex-col gap-3">
                                        <li
                                            v-for="feature in section.features"
                                            :key="feature"
                                            class="flex gap-3 text-sm/7 text-neutral-700 dark:text-neutral-400"
                                        >
                                            <Check
                                                class="mt-0.5 size-5 shrink-0 text-primary-text"
                                                aria-hidden="true"
                                            />
                                            {{ feature }}
                                        </li>
                                    </ul>
                                    <a
                                        :href="docsUrl(section.docsPath)"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        class="mt-2 inline-flex items-center gap-1.5 self-start text-sm/7 font-medium text-primary-text underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                                    >
                                        {{ section.docsLabel }}
                                        <ArrowRight class="size-4" aria-hidden="true" />
                                    </a>
                                </div>
                                <!-- Without variant tabs the example would start level with
                             the eyebrow, which sits 3rem (text-sm/7 + gap-5) above the
                             heading. Offset it so the example always begins at the
                             heading's top edge; tabbed sections already land there. -->
                                <div
                                    class="flex flex-col gap-4"
                                    :class="{ 'lg:mt-12': !section.variants?.length }"
                                >
                                    <VariantTabs
                                        v-if="section.variants?.length"
                                        :options="section.variants"
                                        :model-value="variantIndex(section.slug)"
                                        :aria-label="
                                            t('features.examplesLabel', { title: section.title })
                                        "
                                        @update:model-value="selectVariant(section.slug, $event)"
                                    />
                                    <div
                                        v-if="section.variants?.length"
                                        :key="`${section.slug}-${variantIndex(section.slug)}`"
                                        :class="variantAnimClass(section.slug)"
                                    >
                                        <CodeBlock
                                            :code="
                                                section.variants[variantIndex(section.slug)].code
                                            "
                                            lang="lit"
                                            :transformers="[tagTemplateAsHtml]"
                                        />
                                    </div>
                                    <CodeBlock
                                        v-else-if="section.code"
                                        :code="section.code"
                                        lang="javascript"
                                    />
                                    <!-- Prompt-driven features have no config surface to
                                 show, so the column lists what you'd actually say.
                                 Same blockquote treatment as the homepage section. -->
                                    <ul
                                        v-else-if="section.prompts?.length"
                                        class="flex flex-col gap-4"
                                    >
                                        <li
                                            v-for="prompt in section.prompts"
                                            :key="prompt.label"
                                            class="flex flex-col gap-1.5"
                                        >
                                            <span
                                                class="text-xs/5 font-semibold tracking-wide text-neutral-500 uppercase dark:text-neutral-400"
                                            >
                                                {{ prompt.label }}
                                            </span>
                                            <blockquote
                                                class="rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-4 text-base/7 text-pretty text-neutral-700 italic dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                                            >
                                                {{ prompt.text }}
                                            </blockquote>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </RevealOnScroll>
                    </div>
                </section>
            </template>
        </div>

        <SiteSection
            :eyebrow="t('features.supporting.eyebrow')"
            :headline="t('features.supporting.headline')"
            :subheadline="t('features.supporting.subheadline')"
            bg="gray"
            class="!py-14 sm:!py-20"
        >
            <dl class="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:gap-x-16 lg:gap-y-12">
                <div v-for="(key, idx) in supportingItemKeys" :key="key" class="flex gap-5">
                    <span
                        aria-hidden="true"
                        class="pt-0.5 font-mono text-xs/6 text-neutral-400 tabular-nums dark:text-neutral-600"
                    >
                        {{ String(idx + 1).padStart(2, '0') }}
                    </span>
                    <div class="flex flex-col gap-1.5">
                        <dt class="text-base/7 font-medium text-neutral-950 dark:text-white">
                            {{ t(`features.supportingItems.${key}.title`) }}
                        </dt>
                        <dd
                            class="max-w-prose text-sm/7 text-pretty text-neutral-700 dark:text-neutral-400"
                        >
                            {{ t(`features.supportingItems.${key}.description`) }}
                        </dd>
                    </div>
                </div>
            </dl>
        </SiteSection>

        <SiteSection
            :eyebrow="t('features.migration.eyebrow')"
            :headline="t('features.migration.title')"
            :subheadline="t('features.migration.description')"
            class="!py-16 sm:!py-24"
        >
            <ul class="flex max-w-2xl flex-col gap-3">
                <li
                    v-for="feature in tm('features.migration.features') as string[]"
                    :key="feature"
                    class="flex gap-3 text-sm/7 text-neutral-700 dark:text-neutral-400"
                >
                    <Check class="mt-0.5 size-5 shrink-0 text-primary-text" aria-hidden="true" />
                    {{ feature }}
                </li>
            </ul>
            <div class="mt-8 flex max-w-2xl flex-col gap-5">
                <p
                    class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm/6 text-neutral-700 dark:text-neutral-300"
                >
                    <template v-for="(name, index) in importerNames" :key="name">
                        <span
                            v-if="index > 0"
                            class="text-neutral-300 select-none dark:text-neutral-700"
                            aria-hidden="true"
                            >·</span
                        >
                        <span>{{ name }}</span>
                    </template>
                </p>
                <router-link
                    to="/importers"
                    class="inline-flex items-center gap-1.5 self-start text-sm/7 font-medium text-primary-text underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                    {{ t('features.migration.cta') }}
                    <ArrowRight class="size-4" aria-hidden="true" />
                </router-link>
            </div>
        </SiteSection>

        <section class="bg-white py-20 sm:py-28 dark:bg-neutral-950">
            <SiteContainer>
                <div class="mb-12 flex max-w-2xl flex-col gap-3">
                    <SiteEyebrow>{{ t('features.cta.eyebrow') }}</SiteEyebrow>
                    <h2
                        class="font-display text-3xl/10 tracking-tight text-pretty text-neutral-950 sm:text-4xl/12 dark:text-white"
                    >
                        {{ t('features.cta.headline') }}
                    </h2>
                </div>
                <div class="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
                    <div
                        v-for="path in [
                            {
                                key: 'install',
                                links: [
                                    {
                                        ctaKey: 'cta',
                                        href: localizedUrl('installation', locale),
                                    },
                                ],
                            },
                            // Points at /importers rather than repeating a subset of
                            // the converters — that duplicate list is what went stale
                            // when five new ones shipped.
                            {
                                key: 'migrate',
                                links: [{ ctaKey: 'cta', href: '/importers' }],
                            },
                        ]"
                        :key="path.key"
                        class="group relative flex flex-col gap-5 rounded-2xl border border-neutral-200 bg-neutral-50/60 p-8 transition-colors hover:border-neutral-300 sm:p-10 dark:border-neutral-800 dark:bg-neutral-900/40 dark:hover:border-neutral-700"
                    >
                        <h3
                            class="font-display text-2xl/8 tracking-tight text-neutral-950 sm:text-3xl/10 dark:text-white"
                        >
                            {{ t(`features.cta.${path.key}.title`) }}
                        </h3>
                        <p class="text-base/7 text-neutral-700 dark:text-neutral-400">
                            {{ t(`features.cta.${path.key}.description`) }}
                        </p>
                        <div class="mt-auto flex flex-wrap gap-x-6 gap-y-2">
                            <!-- One card links out to the docs, the other to an
                                 internal route, so the element has to switch: an
                                 in-app path must go through router-link rather than
                                 a full page load. -->
                            <component
                                :is="link.href.startsWith('/') ? 'router-link' : 'a'"
                                v-for="link in path.links"
                                :key="link.href"
                                v-bind="
                                    link.href.startsWith('/')
                                        ? { to: link.href }
                                        : {
                                              href: link.href,
                                              target: '_blank',
                                              rel: 'noopener noreferrer',
                                          }
                                "
                                class="inline-flex items-center gap-1.5 self-start text-sm/7 font-medium text-primary-text underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                            >
                                {{ t(`features.cta.${path.key}.${link.ctaKey}`) }}
                                <ChevronRight class="size-4" />
                            </component>
                        </div>
                    </div>
                </div>
            </SiteContainer>
        </section>

        <FeatureRail
            :items="navItems"
            :active-slug="activeSlug"
            :progress="progress"
            :visible="stackInView"
            :jump="jumpTo"
        />
        <FeatureJump v-model:open="paletteOpen" :items="navItems" :jump="jumpTo" />
    </div>
</template>
