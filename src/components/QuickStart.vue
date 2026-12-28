<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { PhCheck, PhCopy, PhWarning } from '@phosphor-icons/vue'
import SectionHeader from './SectionHeader.vue'
import SectionShell from './SectionShell.vue'
import {
  BASH_TOKEN_CLASSES,
  QUICK_START_MODES,
  QUICK_START_PRESETS
} from '../constants/quickStart'
import type {
  QuickStartCopyStatus,
  QuickStartMode
} from '../types/quickStart'
import { tokenizeBashScript } from '../utils/bashTokenizer'

const activeMode = ref<QuickStartMode>('local')
const activePreset = computed(() => QUICK_START_PRESETS[activeMode.value])
const commandLines = computed(() => tokenizeBashScript(activePreset.value.commands))

const copyStatus = ref<QuickStartCopyStatus>('idle')
let resetTimer: ReturnType<typeof setTimeout> | null = null

const selectMode = (mode: QuickStartMode) => {
  activeMode.value = mode
  copyStatus.value = 'idle'
}

const copyCode = async () => {
  try {
    await navigator.clipboard.writeText(activePreset.value.commands)
    copyStatus.value = 'copied'
  } catch {
    copyStatus.value = 'error'
  }

  if (resetTimer) clearTimeout(resetTimer)
  resetTimer = setTimeout(() => {
    copyStatus.value = 'idle'
    resetTimer = null
  }, 2400)
}

onBeforeUnmount(() => {
  if (resetTimer) clearTimeout(resetTimer)
})
</script>

<template>
  <SectionShell id="quick-start" max-width="5xl" tone="muted">
    <div class="grid lg:grid-cols-[0.72fr_1.28fr] gap-8 items-start">
      <div>
        <SectionHeader
          kicker="Get Started"
          title="Clone, configure, run."
          mode="stack"
        />
        <p class="text-sm text-muted-foreground leading-relaxed -mt-4 mb-4">
          {{ activePreset.note }}
        </p>

        <div class="border border-border bg-card px-3.5 py-2.5 text-xs space-y-1.5">
          <div>
            <span class="font-mono font-bold text-primary">Requires:</span>
            <span class="font-mono text-foreground ml-1.5">{{ activePreset.prerequisites }}</span>
          </div>
          <p class="text-muted-foreground">
            Review
            <a
              href="https://github.com/OussemaJaouadi/Vue-API/blob/main/SECURITY.md"
              target="_blank"
              rel="noopener noreferrer"
              class="font-mono font-semibold text-primary underline underline-offset-2 hover:opacity-80"
            >SECURITY.md</a>
            before exposing to shared networks.
          </p>
        </div>
      </div>

      <div class="surface-tactile overflow-hidden">
        <!-- Terminal header with Local Dev / Docker tabs and touch-friendly Copy button -->
        <div class="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-border bg-muted/60">
          <div class="flex items-center gap-3">
            <div
              class="inline-flex items-center gap-1 border border-border bg-background p-0.5 text-[11px] font-mono font-bold"
              role="tablist"
              aria-label="Setup mode"
            >
              <button
                v-for="mode in QUICK_START_MODES"
                :key="mode"
                type="button"
                role="tab"
                :aria-selected="activeMode === mode"
                class="min-h-8 px-2.5 py-1 transition-colors cursor-pointer"
                :class="activeMode === mode
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'"
                @click="selectMode(mode)"
              >
                {{ QUICK_START_PRESETS[mode].label }}
              </button>
            </div>
            <span class="hidden sm:inline text-xs font-mono text-muted-foreground">
              // {{ activePreset.subtitle }}
            </span>
          </div>

          <button
            type="button"
            @click="copyCode"
            class="btn-tactile-muted min-h-8 px-2.5 py-1 text-[11px] font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer"
            :aria-label="copyStatus === 'copied'
              ? 'Commands copied to clipboard'
              : copyStatus === 'error'
                ? 'Clipboard copy failed — select commands manually'
                : 'Copy setup commands'"
          >
            <PhCheck v-if="copyStatus === 'copied'" :size="13" weight="bold" class="text-primary" />
            <PhWarning v-else-if="copyStatus === 'error'" :size="13" weight="bold" class="text-destructive" />
            <PhCopy v-else :size="13" weight="bold" />
            <span>
              {{ copyStatus === 'copied' ? 'Copied' : copyStatus === 'error' ? 'Select to copy' : 'Copy' }}
            </span>
          </button>
        </div>

        <span class="sr-only" aria-live="polite">
          {{ copyStatus === 'copied'
            ? 'Setup commands copied to clipboard.'
            : copyStatus === 'error'
              ? 'Clipboard access failed. Select the code block to copy manually.'
              : '' }}
        </span>

        <!-- Code block -->
        <pre
          tabindex="0"
          aria-label="Setup shell commands"
          class="p-4 md:p-5 overflow-x-auto text-left font-mono text-xs sm:text-sm leading-relaxed whitespace-pre bg-card"
        ><code
        ><span
          v-for="(line, i) in commandLines"
          :key="i"
          class="block leading-6"
        ><span v-if="line.tokens.length" class="text-muted-foreground/65 select-none">$ </span><span
          v-for="(token, tokenIndex) in line.tokens"
          :key="`${i}-${tokenIndex}`"
          :class="BASH_TOKEN_CLASSES[token.kind]"
        >{{ token.text }}</span><span v-if="line.comment" class="text-[var(--syntax-comment)] italic">{{ line.tokens.length ? '  ' : '' }}{{ line.comment }}</span></span></code></pre>
      </div>
    </div>
  </SectionShell>
</template>
