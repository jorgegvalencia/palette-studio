import { createGlobalState, useStorage } from '@vueuse/core'
import { computed, reactive, ref, watch } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'
import { tokenReferences } from '@/tokens/dependencies'
import { groupsFor, type Category, type Layer, type Section } from '@/workspace/groups'

/** Dónde está el usuario: sección, capa, categoría, grupos abiertos y token seleccionado. */
export const useWorkspace = createGlobalState(() => {
  const store = useTokensStore()
  const { theme } = useTheme()

  const section = ref<Section>('tokens')
  const layer = ref<Layer>('semantic')
  const category = ref<Category>('color')
  /** Pestaña del catálogo. */
  const tab = ref('components')
  /** Token seleccionado en el editor (uno como mucho). */
  const selectedToken = ref<string | null>(null)
  /** Resaltar en el catálogo lo que usa el token seleccionado. Opcional; se recuerda entre visitas. */
  const highlight = useStorage('palette-studio:highlight', false)
  const onlyAffected = ref(false)

  const groups = computed(() => groupsFor(layer.value, category.value, store.scaleNames))

  /** Cada combinación de capa y categoría recuerda qué grupos tiene abiertos. */
  const opened = reactive<Record<string, string[]>>({})
  const key = computed(() => `${layer.value}:${category.value}`)
  const open = computed({
    // Las escalas son largas, así que en primitivas se abre solo la primera.
    get: () => opened[key.value]
      ?? groups.value.slice(0, layer.value === 'primitives' ? 1 : undefined).map((group) => group.id),
    set: (value: string[]) => {
      opened[key.value] = value
    },
  })

  const references = computed(() =>
    tokenReferences({ semantic: store.semantic[theme.value], bridge: store.bridge, system: store.system.semantic }),
  )

  watch([section, category, layer], () => {
    selectedToken.value = null
  })

  return { section, layer, category, tab, selectedToken, highlight, onlyAffected, groups, open, references }
})
