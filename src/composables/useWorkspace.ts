import { createGlobalState, useStorage } from '@vueuse/core'
import { computed, reactive, ref, watch } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { useTokensStore } from '@/stores/tokens'
import { tokenReferences } from '@/tokens/dependencies'
import { groupsFor, groupTokens, type Category, type Section } from '@/workspace/groups'

/** Dónde está el usuario: sección, categoría, grupo y token seleccionado. */
export const useWorkspace = createGlobalState(() => {
  const store = useTokensStore()
  const { theme } = useTheme()

  const section = ref<Section>('usage')
  const category = ref<Category>('color')
  const layer = ref<'semantic' | 'bridge'>('semantic')
  /** Token seleccionado en el editor (uno como mucho); la vista previa aísla lo que le afecta. */
  const selectedToken = ref<string | null>(null)
  /** Columnas de la vista previa; se recuerda entre visitas. */
  const columns = useStorage<1 | 2 | 3>('palette-studio:columns', 2)
  /** Cada combinación de sección y categoría recuerda su grupo. */
  const selected = reactive<Record<string, string>>({})
  const key = computed(() => `${section.value}:${category.value}`)

  const groups = computed(() => groupsFor(section.value, category.value, store.scaleNames))
  const group = computed(() => groups.value.find((item) => item.id === selected[key.value]) ?? groups.value[0])
  const select = (id: string) => {
    selected[key.value] = id
  }

  const references = computed(() =>
    tokenReferences({ semantic: store.semantic[theme.value], bridge: store.bridge, system: store.system.semantic }),
  )
  const tokens = computed(() => (group.value ? groupTokens(group.value, layer.value, store.system.primitives) : []))

  // Por id: el objeto del grupo se recrea al editar y la selección debe conservarse.
  watch([section, category, layer, () => group.value?.id], () => {
    selectedToken.value = null
  })

  return { section, category, layer, selectedToken, columns, groups, group, select, references, tokens }
})
