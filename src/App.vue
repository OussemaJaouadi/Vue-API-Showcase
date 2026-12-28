<script setup lang="ts">
import logoMark from './assets/logo-mark.webp'
import ThemeToggle from './components/ThemeToggle.vue'
import Hero from './components/Hero.vue'
import Architecture from './components/Architecture.vue'
import FeatureCards from './components/FeatureCards.vue'
import Screenshots from './components/Screenshots.vue'
import ScreenshotLightbox from './components/ScreenshotLightbox.vue'
import TechStack from './components/TechStack.vue'
import QuickStart from './components/QuickStart.vue'
import Footer from './components/Footer.vue'
import { useActiveSection } from './composables/useActiveSection'
import {
  closeScreenshotPreview,
  selectedScreenshot,
  selectedScreenshotIndex,
  selectedScreenshotSrc,
  stepScreenshotPreview,
  workbenchVariant
} from './composables/useLightbox'
import { NAV_LINKS } from './constants/navigation'
import { SCREENSHOT_ITEMS } from './constants/screenshots'

const { activeHref } = useActiveSection(NAV_LINKS.map((link) => link.href))
</script>

<template>
  <div class="min-h-screen bg-background text-foreground flex flex-col">
    <!-- Skip link for keyboard navigation -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] btn-tactile-primary bg-background px-4 py-2 text-xs font-mono font-bold"
    >
      Skip to main content
    </a>

    <!-- Navigation Header (solid bg avoids scroll-time blur recompositing) -->
    <header class="sticky top-0 z-50 bg-background border-b border-border">
      <div class="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <!-- Logo and brand name -->
        <a href="#" class="flex items-center gap-2.5 sm:gap-3 shrink-0 whitespace-nowrap hover:opacity-90 transition-opacity">
          <img
            :src="logoMark"
            alt="Vue API Workbench logo"
            width="32"
            height="32"
            decoding="async"
            class="w-8 h-8 object-contain shrink-0"
          />
          <span class="font-bold tracking-tight text-base sm:text-lg font-heading">
            Vue API <span class="text-primary">Workbench</span>
          </span>
        </a>

        <!-- Header actions -->
        <nav aria-label="Primary" class="flex items-center gap-2.5 sm:gap-4 shrink-0">
          <a
            v-for="link in NAV_LINKS"
            :key="link.href"
            :href="link.href"
            :aria-current="activeHref === link.href ? 'location' : undefined"
            class="hidden md:inline-flex items-center py-2 text-sm font-semibold transition-colors"
            :class="activeHref === link.href ? 'text-primary' : 'text-muted-foreground hover:text-primary'"
          >
            {{ link.label }}
          </a>
          <a
            href="https://github.com/OussemaJaouadi/Vue-API"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center min-h-10 btn-tactile-muted px-3 text-xs font-bold"
          >
            GitHub
          </a>

          <div class="h-4 w-px bg-border" aria-hidden="true"></div>

          <ThemeToggle />
        </nav>
      </div>

      <!-- Compact mobile jump bar with 44px touch target height -->
      <nav
        aria-label="Section navigation"
        class="md:hidden border-t border-border/80 bg-background px-2"
      >
        <div class="flex items-center justify-between max-w-md mx-auto">
          <a
            v-for="link in NAV_LINKS"
            :key="link.href"
            :href="link.href"
            :aria-current="activeHref === link.href ? 'location' : undefined"
            class="min-h-11 px-2.5 inline-flex items-center justify-center text-xs font-mono font-semibold transition-colors"
            :class="activeHref === link.href ? 'text-primary' : 'text-muted-foreground hover:text-primary'"
          >
            {{ link.label }}
          </a>
        </div>
      </nav>
    </header>

    <!-- Main Content Area -->
    <main id="main-content" tabindex="-1" class="grow focus:outline-none">
      <Hero />
      <Architecture />
      <FeatureCards />
      <Screenshots />
      <TechStack />
      <QuickStart />
    </main>

    <Footer />

    <ScreenshotLightbox
      :screenshot="selectedScreenshot"
      :current-index="selectedScreenshotIndex ?? 0"
      :total-count="SCREENSHOT_ITEMS.length"
      :image-src="selectedScreenshotSrc"
      :variant="workbenchVariant"
      @close="closeScreenshotPreview"
      @step="stepScreenshotPreview"
      @update:variant="workbenchVariant = $event"
    />
  </div>
</template>
