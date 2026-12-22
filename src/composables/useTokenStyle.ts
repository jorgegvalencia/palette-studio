import { onScopeDispose, watchEffect } from 'vue'
import { useTokensStore } from '@/stores/tokens'

/** Vuelca el CSS de los tokens en un <style> del documento y lo mantiene al día. */
export function useTokenStyle() {
  const store = useTokensStore()
  const style = document.createElement('style')
  style.id = 'palette-tokens'
  document.head.append(style)

  watchEffect(() => {
    style.textContent = store.css
  })
  onScopeDispose(() => style.remove())
}
