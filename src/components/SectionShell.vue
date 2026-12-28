<script setup lang="ts">
import {
  SECTION_MAX_WIDTH_CLASSES,
  SECTION_TONE_CLASSES
} from '../constants/layout'
import type { SectionShellProps } from '../types/layout'

const props = withDefaults(defineProps<SectionShellProps>(), {
  tone: 'background',
  maxWidth: '6xl'
})
</script>

<template>
  <section
    :id="props.id"
    class="relative py-14 md:py-20 border-b border-border scroll-mt-28 md:scroll-mt-20"
    :class="SECTION_TONE_CLASSES[props.tone]"
  >
    <div class="container px-4 mx-auto" :class="SECTION_MAX_WIDTH_CLASSES[props.maxWidth]">
      <slot />
    </div>
  </section>
</template>
