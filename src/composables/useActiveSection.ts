import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useActiveSection(hrefs: readonly string[]) {
  const activeHref = ref<string>('')
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return

    const targets = hrefs
      .map((href) => document.querySelector<HTMLElement>(href))
      .filter((el): el is HTMLElement => el !== null)

    if (targets.length === 0) return

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        const top = visible[0]
        if (top?.target.id) {
          activeHref.value = `#${top.target.id}`
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.2, 0.5]
      }
    )

    for (const el of targets) {
      observer.observe(el)
    }
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })

  return { activeHref }
}
