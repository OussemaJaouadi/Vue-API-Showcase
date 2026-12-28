<script setup lang="ts">
import { computed } from 'vue'
import {
  PhArrowDown,
  PhArrowsOutSimple,
  PhGithubLogo,
  PhMoon,
  PhSun
} from '@phosphor-icons/vue'
import {
  openScreenshotPreview,
  resolveScreenshotSrc,
  workbenchVariant
} from '../composables/useLightbox'
import { SCREENSHOT_ITEMS } from '../constants/screenshots'

const featuredWorkbench = computed(() => SCREENSHOT_ITEMS[0]!)
</script>

<template>
  <section class="relative border-b border-border bg-background hero-grid overflow-hidden">
    <div class="container max-w-6xl px-4 mx-auto pt-12 pb-14 md:pt-16 md:pb-20">
      <div class="text-center max-w-3xl mx-auto">
        <p class="section-kicker mb-4">
          Go 1.25 · Nuxt 4 · Pinia · Bun · SQLite · MIT
        </p>

        <h1 class="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-tight text-foreground mb-5 leading-[1.06]">
          Vue API <span class="text-primary">Workbench</span>
        </h1>

        <p class="text-base sm:text-xl text-muted-foreground leading-relaxed mb-7 max-w-2xl mx-auto">
          Self-hosted browser workbench for proxied HTTP and WebSocket execution, declarative assertions and response captures, and sequential collection runs.
        </p>

        <div class="flex flex-col sm:flex-row gap-3 justify-center mb-10 md:mb-12">
          <a
            href="https://github.com/OussemaJaouadi/Vue-API"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-tactile-primary min-h-11 px-6 py-3 text-sm font-bold inline-flex items-center justify-center gap-2.5"
          >
            <PhGithubLogo :size="19" weight="bold" />
            View on GitHub
          </a>
          <a
            href="#features"
            class="btn-tactile-muted min-h-11 px-6 py-3 text-sm font-bold inline-flex items-center justify-center gap-2.5"
          >
            Explore Features
            <PhArrowDown :size="17" weight="bold" />
          </a>
        </div>
      </div>

      <!-- Above-the-fold theme-synced Workbench preview (LCP focal point) -->
      <div class="max-w-5xl mx-auto surface-tactile-primary overflow-hidden">
        <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-border bg-muted/60">
          <div class="flex items-center gap-2 min-w-0">
            <span class="size-2 bg-primary shrink-0" aria-hidden="true"></span>
            <span class="text-[11px] font-mono font-bold uppercase tracking-[0.1em] text-foreground truncate">
              Request Workbench
            </span>
            <span class="hidden sm:inline text-[11px] font-mono text-muted-foreground">
              // {{ workbenchVariant }} theme
            </span>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <div
              class="inline-flex items-center gap-1 border border-border bg-background p-0.5 text-[11px] font-mono font-bold"
              role="group"
              aria-label="Workbench screenshot theme"
            >
              <button
                type="button"
                class="min-h-8 min-w-8 inline-flex items-center justify-center gap-1.5 px-2.5 py-1 transition-colors cursor-pointer"
                :class="workbenchVariant === 'dark' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
                :aria-pressed="workbenchVariant === 'dark'"
                aria-label="Show dark workbench preview"
                @click="workbenchVariant = 'dark'"
              >
                <PhMoon :size="13" weight="bold" />
                <span class="hidden sm:inline">Dark</span>
              </button>
              <button
                type="button"
                class="min-h-8 min-w-8 inline-flex items-center justify-center gap-1.5 px-2.5 py-1 transition-colors cursor-pointer"
                :class="workbenchVariant === 'light' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
                :aria-pressed="workbenchVariant === 'light'"
                aria-label="Show light workbench preview"
                @click="workbenchVariant = 'light'"
              >
                <PhSun :size="13" weight="bold" />
                <span class="hidden sm:inline">Light</span>
              </button>
            </div>
            <button
              type="button"
              class="btn-tactile-muted min-h-9 min-w-9 px-2.5 py-1 text-[11px] font-mono font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              aria-label="Expand Request Workbench screenshot"
              @click="openScreenshotPreview(featuredWorkbench)"
            >
              <PhArrowsOutSimple :size="14" weight="bold" />
              <span class="hidden sm:inline">Expand</span>
            </button>
          </div>
        </div>

        <button
          type="button"
          class="relative block w-full aspect-[16/10] bg-background group cursor-zoom-in text-left"
          aria-label="Inspect Request Workbench full screen"
          @click="openScreenshotPreview(featuredWorkbench)"
        >
          <img
            :src="resolveScreenshotSrc(featuredWorkbench)"
            :alt="`Request Workbench (${workbenchVariant} theme) screenshot`"
            width="1920"
            height="1200"
            fetchpriority="high"
            decoding="async"
            class="absolute inset-0 size-full object-cover object-top"
          />
          <span class="pointer-events-none absolute right-3 bottom-3 px-2.5 py-1 border border-border bg-card/95 text-[11px] font-mono font-bold text-foreground opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity inline-flex items-center gap-1.5">
            <PhArrowsOutSimple :size="12" weight="bold" class="text-primary" />
            Inspect
          </span>
        </button>
      </div>
    </div>
  </section>
</template>
