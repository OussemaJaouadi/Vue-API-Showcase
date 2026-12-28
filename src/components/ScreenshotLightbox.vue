<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import {
  PhCaretLeft,
  PhCaretRight,
  PhMoon,
  PhSun,
  PhX
} from '@phosphor-icons/vue'
import type {
  ScreenshotLightboxProps,
  ScreenshotVariant
} from '../types/screenshots'

const props = defineProps<ScreenshotLightboxProps>()

const emit = defineEmits<{
  close: []
  step: [delta: number]
  'update:variant': [variant: ScreenshotVariant]
}>()

const dialogRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)
let previouslyFocused: HTMLElement | null = null
let touchStartX = 0
let touchStartY = 0

const handleTouchStart = (event: TouchEvent) => {
  const touch = event.changedTouches[0]
  if (!touch) return
  touchStartX = touch.clientX
  touchStartY = touch.clientY
}

const handleTouchEnd = (event: TouchEvent) => {
  const touch = event.changedTouches[0]
  if (!touch) return
  const dx = touch.clientX - touchStartX
  const dy = touch.clientY - touchStartY
  if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    emit('step', dx < 0 ? 1 : -1)
  }
}

const trapTabKey = (event: KeyboardEvent) => {
  const container = dialogRef.value
  if (!container) return
  const focusables = Array.from(
    container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null)

  if (focusables.length === 0) return
  const first = focusables[0]!
  const last = focusables[focusables.length - 1]!

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') emit('close')
  else if (event.key === 'ArrowRight') emit('step', 1)
  else if (event.key === 'ArrowLeft') emit('step', -1)
  else if (event.key === 'Tab') trapTabKey(event)
}

watch(
  () => props.screenshot,
  async (shot) => {
    if (shot) {
      previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeydown)
      await nextTick()
      closeButtonRef.value?.focus()
      return
    }

    document.body.style.overflow = ''
    window.removeEventListener('keydown', handleKeydown)
    previouslyFocused?.focus()
    previouslyFocused = null
  }
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="screenshot"
      ref="dialogRef"
      class="fixed inset-0 z-[100] bg-background/90 p-3 sm:p-6 md:p-8 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      @click.self="emit('close')"
    >
      <div class="w-full max-w-7xl max-h-[92vh] surface-tactile p-3 md:p-4 overflow-hidden flex flex-col">
        <!-- Single visible Close button across all breakpoints; controls wrap cleanly below title on mobile -->
        <div class="grid grid-cols-[1fr_auto] sm:flex sm:items-center sm:justify-between gap-3 pb-3 border-b border-border shrink-0">
          <div class="order-1 min-w-0">
            <div class="flex items-center gap-2 mb-1">
              <span class="section-kicker">Preview</span>
              <span class="text-[11px] font-mono text-muted-foreground whitespace-nowrap">
                {{ currentIndex + 1 }} / {{ totalCount }}
              </span>
            </div>
            <h3 id="lightbox-title" class="font-heading font-bold text-foreground leading-snug">
              {{ screenshot.title }}
            </h3>
          </div>

          <button
            ref="closeButtonRef"
            type="button"
            class="order-2 sm:order-3 justify-self-end self-start sm:self-center btn-tactile-muted min-h-9 min-w-9 p-2 inline-flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Close preview"
            @click="emit('close')"
          >
            <PhX :size="18" weight="bold" />
          </button>

          <div class="order-3 col-span-2 sm:order-2 sm:col-span-1 sm:ml-auto flex items-center justify-between sm:justify-end gap-2 shrink-0">
            <div
              v-if="screenshot.darkAssetId && screenshot.lightAssetId"
              class="inline-flex items-center gap-1 border border-border bg-background p-0.5 text-xs font-mono font-bold"
              role="group"
              aria-label="Lightbox workbench theme"
            >
              <button
                type="button"
                class="min-h-8 inline-flex items-center gap-1 px-2.5 py-1 transition-colors cursor-pointer"
                :class="variant === 'dark' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
                :aria-pressed="variant === 'dark'"
                @click="emit('update:variant', 'dark')"
              >
                <PhMoon :size="13" weight="bold" />
                Dark
              </button>
              <button
                type="button"
                class="min-h-8 inline-flex items-center gap-1 px-2.5 py-1 transition-colors cursor-pointer"
                :class="variant === 'light' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'"
                :aria-pressed="variant === 'light'"
                @click="emit('update:variant', 'light')"
              >
                <PhSun :size="13" weight="bold" />
                Light
              </button>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="btn-tactile-muted min-h-9 min-w-9 p-2 inline-flex items-center justify-center cursor-pointer"
                aria-label="Previous screenshot"
                @click="emit('step', -1)"
              >
                <PhCaretLeft :size="16" weight="bold" />
              </button>
              <button
                type="button"
                class="btn-tactile-muted min-h-9 min-w-9 p-2 inline-flex items-center justify-center cursor-pointer"
                aria-label="Next screenshot"
                @click="emit('step', 1)"
              >
                <PhCaretRight :size="16" weight="bold" />
              </button>
            </div>
          </div>
        </div>

        <div
          class="mt-3 max-h-[74vh] overflow-auto bg-background border border-border touch-pan-y"
          @touchstart.passive="handleTouchStart"
          @touchend.passive="handleTouchEnd"
        >
          <img
            :src="imageSrc"
            :alt="`${screenshot.title} screenshot preview`"
            width="1920"
            height="1200"
            decoding="async"
            class="w-full h-auto"
          />
        </div>
        <p class="mt-3 text-xs sm:text-sm text-muted-foreground leading-relaxed shrink-0">
          {{ screenshot.caption }}
        </p>
      </div>
    </div>
  </Teleport>
</template>
