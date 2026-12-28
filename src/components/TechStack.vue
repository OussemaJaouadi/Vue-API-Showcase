<script setup lang="ts">
import SectionHeader from './SectionHeader.vue'
import SectionShell from './SectionShell.vue'
import { TECH_STACK_ITEMS } from '../constants/techStack'
import { ICON_REGISTRY } from '../ui/iconRegistry'
</script>

<template>
  <SectionShell id="tech-stack" tone="background">
    <div class="grid lg:grid-cols-[0.68fr_1.32fr] gap-8 items-start">
      <div>
        <SectionHeader
          kicker="Stack"
          title="Built with"
          mode="stack"
        />
        <p class="text-sm text-muted-foreground leading-relaxed -mt-4">
          A lean Nuxt 4 + Go 1.25 stack with zero external database dependencies, strict runtime validation at API edges, and automated architecture fitness tests.
        </p>
      </div>

      <div class="surface-tactile overflow-hidden">
        <div class="grid sm:grid-cols-2">
          <div
            v-for="item in TECH_STACK_ITEMS"
            :key="item.layer"
            class="p-4 border-b border-border sm:[&:nth-child(odd)]:border-r last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0 flex gap-3.5 items-start"
          >
            <div class="shrink-0 w-9 h-9 border border-primary/35 bg-primary/10 text-primary inline-flex items-center justify-center">
              <component :is="ICON_REGISTRY[item.icon]" :size="18" weight="bold" />
            </div>
            <div>
              <div class="text-[11px] font-mono font-bold uppercase tracking-[0.08em] text-muted-foreground mb-1">
                {{ item.layer }}
              </div>
              <div class="font-heading font-bold text-sm text-foreground leading-snug">
                {{ item.technology }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SectionShell>
</template>
