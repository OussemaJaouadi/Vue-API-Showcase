<script setup lang="ts">
import SectionHeader from './SectionHeader.vue'
import SectionShell from './SectionShell.vue'
import { FEATURE_GROUPS } from '../constants/features'
import { ICON_REGISTRY } from '../ui/iconRegistry'
</script>

<template>
  <SectionShell id="features" tone="background">
    <SectionHeader
      kicker="Features"
      title="Three workflows, one backend boundary."
    />

    <div class="grid lg:grid-cols-3 gap-5">
      <article
        v-for="group in FEATURE_GROUPS"
        :key="group.title"
        class="p-5 flex flex-col"
        :class="group.featured ? 'surface-tactile-primary' : 'surface-tactile'"
      >
        <div class="flex items-start gap-3 mb-5">
          <div
            class="p-2.5 border shrink-0"
            :class="group.featured
              ? 'border-primary/45 bg-primary/12 text-primary'
              : 'border-border bg-muted/60 text-foreground'"
          >
            <component :is="ICON_REGISTRY[group.icon]" :size="22" weight="bold" />
          </div>
          <div>
            <h3 class="text-xl font-bold font-heading text-foreground mb-1.5">{{ group.title }}</h3>
            <p class="text-sm text-muted-foreground leading-relaxed">{{ group.summary }}</p>
          </div>
        </div>

        <div class="grid gap-3">
          <div
            v-for="item in group.items"
            :key="item.title"
            class="surface-flat p-3.5 bg-background/60"
          >
            <div class="flex items-center gap-2 mb-1.5">
              <component
                :is="ICON_REGISTRY[item.icon]"
                :size="16"
                weight="bold"
                class="shrink-0 text-primary"
              />
              <h4 class="font-heading font-bold text-sm text-foreground">{{ item.title }}</h4>
            </div>
            <p class="text-xs leading-relaxed text-muted-foreground">{{ item.description }}</p>
          </div>
        </div>
      </article>
    </div>
  </SectionShell>
</template>
