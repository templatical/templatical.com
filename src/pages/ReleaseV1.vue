<script setup lang="ts">
import HeroAurora from '@/components/HeroAurora.vue';
import HeroHeadline from '@/components/HeroHeadline.vue';
import SiteContainer from '@/components/SiteContainer.vue';
import SiteEyebrow from '@/components/SiteEyebrow.vue';
import SiteText from '@/components/SiteText.vue';
import { docsAnchor, useChangelog } from '@/composables/useChangelog';
import { usePageMeta } from '@/composables/usePageMeta';
import { localizedUrl } from '@/lib/urls';
import { RELEASE_AREAS, STABLE_RELEASE, releaseDate } from '@/lib/v1-release';
import { ArrowRight, ChevronRight } from '@lucide/vue';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';

const { t, tm, locale } = useI18n();

usePageMeta('releaseV1.meta.title', 'releaseV1.meta.description');

const { versions } = useChangelog();

/** From the build-time changelog, so the page never states a date nobody published. */
const releasedOn = computed<string | null>(() => {
    const date = releaseDate(versions.value);
    if (!date) return null;
    return new Intl.DateTimeFormat(locale.value, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        timeZone: 'UTC',
    }).format(new Date(`${date}T00:00:00Z`));
});

const semverPoints = computed(() => tm('releaseV1.semver.points') as string[]);
const upgradeSteps = computed(() => tm('releaseV1.upgrade.steps') as string[]);

/** Literal commands stay out of i18n: they are the same in every locale. */
const skillInstallCommand = 'npx skills add templatical/sdk';
const skillUpdateCommand = 'npx skills update templatical';

const linkClass =
    'inline-flex items-center gap-1.5 text-sm/7 font-medium text-primary-text underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none';
const commandClass =
    'block w-fit max-w-full overflow-x-auto rounded-md bg-neutral-100 px-3 py-2 font-mono text-sm/6 whitespace-nowrap text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100';
const h2Class =
    'font-display text-2xl/8 tracking-tight text-pretty text-neutral-950 sm:text-3xl/10 dark:text-white';
</script>

<template>
    <div>
        <section class="relative -mt-21 bg-white pt-37 pb-16 sm:pt-41 sm:pb-20 dark:bg-neutral-950">
            <HeroAurora
                root-class="inset-x-0 top-0 -bottom-40"
                fade-class="bg-gradient-to-b from-transparent from-55% to-white dark:to-neutral-950"
            />
            <SiteContainer class="relative">
                <div class="flex max-w-2xl flex-col gap-6">
                    <div class="flex flex-col gap-2">
                        <SiteEyebrow>{{ t('releaseV1.hero.eyebrow') }}</SiteEyebrow>
                        <HeroHeadline :text="t('releaseV1.hero.headline')" as="h1" />
                    </div>
                    <SiteText size="lg" class="flex flex-col gap-4 text-pretty">
                        <p>{{ t('releaseV1.hero.subheadline') }}</p>
                        <p v-if="releasedOn" class="text-base/7 text-neutral-500">
                            {{ t('releaseV1.hero.releasedOn', { date: releasedOn }) }}
                        </p>
                    </SiteText>
                    <div class="flex flex-wrap gap-x-6 gap-y-2">
                        <a
                            :href="localizedUrl('migratingTo1Docs', locale)"
                            target="_blank"
                            rel="noopener noreferrer"
                            :class="linkClass"
                        >
                            {{ t('releaseV1.links.migration') }}
                            <ChevronRight class="size-4" />
                        </a>
                        <a
                            :href="localizedUrl('versioningDocs', locale)"
                            target="_blank"
                            rel="noopener noreferrer"
                            :class="linkClass"
                        >
                            {{ t('releaseV1.links.versioning') }}
                            <ChevronRight class="size-4" />
                        </a>
                    </div>
                </div>
            </SiteContainer>
        </section>

        <!-- `relative` on each container lifts the copy above the hero aurora, which
             bleeds 160px into this section (same arrangement as /faq). -->
        <section aria-labelledby="semver" class="bg-white py-12 sm:py-16 dark:bg-neutral-950">
            <SiteContainer class="relative">
                <div class="mx-auto flex max-w-3xl flex-col gap-6">
                    <h2 id="semver" :class="h2Class">{{ t('releaseV1.semver.headline') }}</h2>
                    <SiteText class="flex flex-col gap-4">
                        <p>{{ t('releaseV1.semver.lead') }}</p>
                        <ul class="list-disc space-y-2 pl-5 marker:text-neutral-400">
                            <li v-for="point in semverPoints" :key="point">{{ point }}</li>
                        </ul>
                        <p>{{ t('releaseV1.semver.licence') }}</p>
                    </SiteText>
                </div>
            </SiteContainer>
        </section>

        <section aria-labelledby="changes" class="bg-white py-12 sm:py-16 dark:bg-neutral-950">
            <SiteContainer>
                <div class="mx-auto flex max-w-3xl flex-col gap-10">
                    <div class="flex flex-col gap-4">
                        <h2 id="changes" :class="h2Class">
                            {{ t('releaseV1.changes.headline') }}
                        </h2>
                        <SiteText>
                            <p>{{ t('releaseV1.changes.lead') }}</p>
                        </SiteText>
                    </div>

                    <div v-for="area in RELEASE_AREAS" :key="area.key" class="flex flex-col gap-3">
                        <h3 class="text-lg/7 font-semibold text-neutral-950 dark:text-white">
                            {{ t(`releaseV1.areas.${area.key}.title`) }}
                        </h3>
                        <SiteText>
                            <p>{{ t(`releaseV1.areas.${area.key}.body`) }}</p>
                        </SiteText>
                        <ul
                            v-if="area.renames.length"
                            class="flex flex-col gap-2"
                            :aria-label="t('releaseV1.changes.renamesLabel')"
                        >
                            <li
                                v-for="[before, after] in area.renames"
                                :key="before"
                                class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs/6"
                            >
                                <code
                                    class="rounded-md bg-neutral-100 px-1.5 py-0.5 text-neutral-600 line-through decoration-neutral-400 dark:bg-neutral-900 dark:text-neutral-400"
                                    >{{ before }}</code
                                >
                                <ArrowRight
                                    class="size-3.5 shrink-0 text-neutral-400"
                                    aria-hidden="true"
                                />
                                <span class="sr-only">{{ t('releaseV1.changes.becomes') }}</span>
                                <code
                                    class="rounded-md bg-neutral-100 px-1.5 py-0.5 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100"
                                    >{{ after }}</code
                                >
                            </li>
                        </ul>
                    </div>

                    <p class="text-sm/6 text-neutral-500">
                        {{ t('releaseV1.changes.source') }}
                        <a
                            :href="docsAnchor(STABLE_RELEASE)"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="font-medium text-primary-text underline-offset-2 hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                            >{{ t('releaseV1.changes.sourceLink') }}</a
                        >
                    </p>
                </div>
            </SiteContainer>
        </section>

        <section
            aria-labelledby="upgrade"
            class="bg-white py-12 pb-20 sm:py-16 sm:pb-28 dark:bg-neutral-950"
        >
            <SiteContainer>
                <div class="mx-auto flex max-w-3xl flex-col gap-6">
                    <h2 id="upgrade" :class="h2Class">{{ t('releaseV1.upgrade.headline') }}</h2>
                    <SiteText class="flex flex-col gap-4">
                        <p>{{ t('releaseV1.upgrade.skillLead') }}</p>
                        <code :class="commandClass">{{ skillInstallCommand }}</code>
                        <p>{{ t('releaseV1.upgrade.skillUpdate') }}</p>
                        <code :class="commandClass">{{ skillUpdateCommand }}</code>
                        <p>{{ t('releaseV1.upgrade.skillPrompt') }}</p>
                        <p>{{ t('releaseV1.upgrade.rolloutLead') }}</p>
                        <ol class="list-decimal space-y-2 pl-5 marker:text-neutral-400">
                            <li v-for="step in upgradeSteps" :key="step">{{ step }}</li>
                        </ol>
                        <p>{{ t('releaseV1.upgrade.manual') }}</p>
                    </SiteText>
                    <div class="flex flex-wrap gap-x-6 gap-y-2">
                        <a
                            :href="localizedUrl('agentSkillDocs', locale)"
                            target="_blank"
                            rel="noopener noreferrer"
                            :class="linkClass"
                        >
                            {{ t('releaseV1.links.agentSkill') }}
                            <ChevronRight class="size-4" />
                        </a>
                        <a
                            :href="localizedUrl('migratingTo1Docs', locale)"
                            target="_blank"
                            rel="noopener noreferrer"
                            :class="linkClass"
                        >
                            {{ t('releaseV1.links.migration') }}
                            <ChevronRight class="size-4" />
                        </a>
                        <a
                            :href="localizedUrl('versioningDocs', locale)"
                            target="_blank"
                            rel="noopener noreferrer"
                            :class="linkClass"
                        >
                            {{ t('releaseV1.links.versioning') }}
                            <ChevronRight class="size-4" />
                        </a>
                    </div>
                </div>
            </SiteContainer>
        </section>
    </div>
</template>
