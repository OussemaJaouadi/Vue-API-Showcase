<script setup lang="ts">
import { PhArrowDown, PhArrowRight } from '@phosphor-icons/vue'
import SectionShell from './SectionShell.vue'
import {
  ARCHITECTURE_DOWNSTREAM_NODES,
  ARCHITECTURE_FLOW_NODES
} from '../constants/architecture'
import { ICON_REGISTRY } from '../ui/iconRegistry'
</script>

<template>
  <SectionShell id="architecture" tone="muted">
    <div class="grid lg:grid-cols-[0.72fr_1.28fr] gap-8 lg:gap-10 items-start">
      <div>
        <div class="section-kicker mb-3">Architecture</div>
        <h2 class="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">
          The browser never connects directly to target APIs.
        </h2>
        <p class="text-muted-foreground text-base leading-relaxed mb-5">
          Every HTTP and WebSocket request passes through the Go proxy — where AES-256-GCM secrets are interpolated server-side, post-DNS <code class="font-mono text-sm text-foreground">netguard</code> blocks private/metadata egress, and embedded Goose migrations keep SQLite in sync.
        </p>
        <div class="border border-border bg-card px-3.5 py-3 text-xs text-muted-foreground leading-relaxed">
          <span class="font-mono font-bold text-primary">DAG Guardrails:</span>
          Automated Vitest &amp; Go module-boundary fitness tests enforce strict acyclic layers across frontend and backend.
        </div>
      </div>

      <div class="surface-tactile p-4 md:p-5">
        <div class="flex items-center justify-between gap-3 mb-5">
          <div>
            <div class="text-[11px] font-mono font-bold uppercase tracking-[0.1em] text-muted-foreground mb-1">Request path</div>
            <div class="font-heading font-bold text-foreground">Controlled network boundary</div>
          </div>
          <div class="hidden sm:block h-px flex-1 bg-border"></div>
          <span class="px-2 py-0.5 border border-primary/40 bg-primary/10 text-[11px] font-mono font-bold text-primary">
            Proxy first
          </span>
        </div>

        <!-- Primary horizontal flow with explicit directional arrows -->
        <div class="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-2.5 items-stretch">
          <template v-for="(node, index) in ARCHITECTURE_FLOW_NODES" :key="node.title">
            <div
              class="border p-4 flex flex-col justify-between"
              :class="node.primary
                ? 'border-primary/50 bg-primary/[0.06]'
                : 'border-border bg-background'"
            >
              <div class="flex items-start justify-between gap-2 mb-4">
                <div
                  class="size-9 border inline-flex items-center justify-center"
                  :class="node.primary
                    ? 'border-primary/45 bg-primary/12 text-primary'
                    : 'border-border bg-card text-foreground'"
                >
                  <component :is="ICON_REGISTRY[node.icon]" :size="19" weight="bold" />
                </div>
                <span class="text-[10px] font-mono font-bold uppercase tracking-[0.1em] text-muted-foreground">
                  {{ node.zone }}
                </span>
              </div>
              <div>
                <h3 class="font-heading font-bold text-sm text-foreground mb-1">{{ node.title }}</h3>
                <p class="text-xs text-muted-foreground leading-relaxed">{{ node.detail }}</p>
              </div>
            </div>

            <div
              v-if="index < ARCHITECTURE_FLOW_NODES.length - 1"
              class="flex items-center justify-center text-muted-foreground py-0.5 md:py-0"
              aria-hidden="true"
            >
              <PhArrowRight :size="16" weight="bold" class="hidden md:block text-primary" />
              <PhArrowDown :size="16" weight="bold" class="md:hidden text-primary" />
            </div>
          </template>
        </div>

        <!-- Directional stem explicitly anchored under Go Backend Proxy (column 3) -->
        <div class="grid md:grid-cols-[1fr_auto_1fr_auto_1fr] gap-2.5" aria-hidden="true">
          <div class="hidden md:block"></div>
          <div class="hidden md:block"></div>
          <div class="hidden md:block"></div>
          <div class="hidden md:block"></div>
          <div class="flex flex-col items-center py-2 text-primary">
            <div class="h-4 w-0.5 bg-primary/55"></div>
            <PhArrowDown :size="14" weight="bold" class="-mt-1" />
          </div>
        </div>

        <!-- Backend fan-out box -->
        <div class="border border-dashed border-primary/40 bg-background p-3.5 md:p-4">
          <div class="flex items-center justify-between gap-3 mb-3">
            <span class="text-[11px] font-mono font-bold uppercase tracking-[0.1em] text-primary">
              Go Proxy fan-out
            </span>
            <span class="text-[11px] font-mono text-muted-foreground">Migrate · encrypt · guard</span>
          </div>
          <div class="grid sm:grid-cols-3 gap-3">
            <div
              v-for="node in ARCHITECTURE_DOWNSTREAM_NODES"
              :key="node.title"
              class="border border-border bg-card p-3"
            >
              <div class="flex items-center gap-2 mb-1.5">
                <component :is="ICON_REGISTRY[node.icon]" :size="17" weight="bold" class="text-primary shrink-0" />
                <div class="font-heading font-bold text-sm text-foreground">{{ node.title }}</div>
              </div>
              <p class="text-[11px] leading-relaxed text-muted-foreground">{{ node.detail }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SectionShell>
</template>
