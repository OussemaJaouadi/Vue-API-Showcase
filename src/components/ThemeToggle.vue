<script setup lang="ts">
import { onMounted } from 'vue'
import { PhSun, PhMoon } from '@phosphor-icons/vue'
import { initTheme, isDark, toggleTheme } from '../composables/useTheme'

onMounted(() => {
  initTheme()
})
</script>

<template>
  <button
    type="button"
    @click="toggleTheme"
    class="btn-tactile-muted min-h-10 min-w-10 p-2 inline-flex items-center justify-center cursor-pointer"
    :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    :aria-pressed="isDark"
  >
    <PhSun v-if="isDark" :size="20" weight="bold" />
    <PhMoon v-else :size="20" weight="bold" />
  </button>
</template>
