<script setup lang="ts">
import { computed } from 'vue'
import { PhArrowsOutSimple } from '@phosphor-icons/vue'
import SectionHeader from './SectionHeader.vue'
import SectionShell from './SectionShell.vue'
import {
  openScreenshotPreview,
  resolveScreenshotSrcSet,
  resolveScreenshotThumbSrc
} from '../composables/useLightbox'
import { SCREENSHOT_ITEMS } from '../constants/screenshots'
import { ICON_REGISTRY } from '../ui/iconRegistry'

const galleryScreenshots = computed(() => SCREENSHOT_ITEMS.slice(1))
</script>

<template>
  <SectionShell id="screenshots" tone="muted">
    <SectionHeader
      kicker="Preview"
      title="Every workflow, captured live."
      body="High-DPI captures of declarative assertions, collection runs, fuzzy command palette, encrypted secrets, and workspace access policies."
    />

    <div class="grid sm:grid-cols-2 gap-5">
      <article
        v-for="shot in galleryScreenshots"
        :key="shot.id"
        class="surface-tactile p-3.5 sm:p-4 flex flex-col"
      >
        <button
          type="button"
          class="relative block w-full aspect-[16/10] border border-border bg-background overflow-hidden mb-3.5 group cursor-zoom-in text-left"
          :aria-label="`Inspect ${shot.title} screenshot`"
          @click="openScreenshotPreview(shot)"
        >
          <img
            :src="resolveScreenshotThumbSrc(shot)"
            :srcset="resolveScreenshotSrcSet(shot)"
            sizes="(max-width: 640px) 92vw, 48vw"
            :alt="`${shot.title} screenshot`"
            width="960"
            height="600"
            loading="lazy"
            decoding="async"
            class="absolute inset-0 size-full object-cover object-top"
          />
          <span class="pointer-events-none absolute right-2.5 bottom-2.5 px-2 py-1 border border-border bg-card/95 text-[11px] font-mono font-bold text-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity inline-flex items-center gap-1.5">
            <PhArrowsOutSimple :size="12" weight="bold" class="text-primary" />
            Inspect
          </span>
        </button>

        <div class="flex items-center gap-2 mb-1">
          <component :is="ICON_REGISTRY[shot.icon]" :size="16" weight="bold" class="shrink-0 text-primary" />
          <h3 class="font-heading font-bold text-sm text-foreground">{{ shot.title }}</h3>
        </div>
        <p class="text-xs text-muted-foreground leading-relaxed">{{ shot.caption }}</p>
      </article>
    </div>
  </SectionShell>
</template>
