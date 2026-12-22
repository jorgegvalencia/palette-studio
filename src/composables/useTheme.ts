import { createGlobalState, useDark } from '@vueuse/core'
import { computed } from 'vue'
import type { Theme } from '@/tokens/semantic'

export const useTheme = createGlobalState(() => {
  const isDark = useDark()
  const theme = computed<Theme>(() => (isDark.value ? 'dark' : 'light'))
  return { isDark, theme }
})
