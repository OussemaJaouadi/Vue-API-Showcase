import { ref } from 'vue'
import type { ThemeMode } from '../types/theme'

export const isDark = ref(true)

let initialized = false

const applyTheme = (dark: boolean) => {
  const html = document.documentElement
  if (dark) {
    html.classList.add('dark')
  } else {
    html.classList.remove('dark')
  }
}

export const initTheme = () => {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  const mediaQuery = window.matchMedia('(prefers-color-scheme: light)')
  const savedTheme = localStorage.getItem('theme') as ThemeMode | null

  isDark.value = !(savedTheme === 'light' || (!savedTheme && mediaQuery.matches))
  applyTheme(isDark.value)

  mediaQuery.addEventListener('change', (event) => {
    if (localStorage.getItem('theme')) return
    isDark.value = !event.matches
    applyTheme(isDark.value)
  })
}

export const toggleTheme = () => {
  isDark.value = !isDark.value
  applyTheme(isDark.value)
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
}

if (typeof window !== 'undefined') {
  initTheme()
}
