import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

/**
 * Strips unused Phosphor icon weight branches (duotone, fill, light, regular, thin)
 * because this showcase renders icons exclusively with weight="bold".
 * Allows Rolldown/Rollup to tree-shake ~5/6ths of icon SVG path definitions.
 */
function phosphorBoldOnly(): Plugin {
  return {
    name: 'phosphor-bold-only',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('@phosphor-icons/vue/dist/icons/') || !id.endsWith('.vue.mjs')) {
        return null
      }
      const transformed = code.replace(
        /:\s*[a-zA-Z_$][\w$]*\.value\s*===\s*"duotone"[\s\S]*?:\s*([a-zA-Z_$][\w$]*\("",\s*!0\))/,
        ': $1'
      )
      return transformed === code ? null : { code: transformed, map: null }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    phosphorBoldOnly(),
    vue(),
    tailwindcss(),
  ],
})
