/**
 * Averigua qué elementos usan unas variables de color: las cambia un instante por un color de prueba,
 * compara los estilos calculados y las restaura. Todo ocurre en la misma tarea, así que no se pinta.
 * No detecta lo que solo se ve en hover o foco, ni los pseudoelementos.
 */

const SENTINEL = 'rgb(1, 2, 3)'

function read(element: Element) {
  const style = getComputedStyle(element)
  // `color` se hereda: solo cuenta en quien lo pinta (texto propio, campos e iconos).
  const paintsColor =
    element.matches('input, textarea, svg') ||
    [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim())
  const hasBorder = ['Top', 'Right', 'Bottom', 'Left'].some(
    (side) => parseFloat(style.getPropertyValue(`border-${side.toLowerCase()}-width`)) > 0,
  )

  return [
    paintsColor ? style.color : '',
    style.backgroundColor,
    style.backgroundImage,
    style.boxShadow,
    hasBorder ? style.borderColor : '',
    style.outlineStyle !== 'none' ? style.outlineColor : '',
    element instanceof SVGElement ? `${style.fill} ${style.stroke}` : '',
  ].join('|')
}

export function elementsUsing(elements: Element[], variables: string[]): Element[] {
  if (!elements.length || !variables.length) return []
  const root = document.documentElement
  // Sin transiciones, los estilos calculados reflejan el cambio al momento.
  const still = document.createElement('style')
  still.textContent = '*, *::before, *::after { transition: none !important }'
  document.head.appendChild(still)

  const before = elements.map(read)
  const previous = variables.map((variable) => root.style.getPropertyValue(variable))
  variables.forEach((variable) => root.style.setProperty(variable, SENTINEL))
  const changed = elements.filter((element, index) => read(element) !== before[index])
  variables.forEach((variable, index) => {
    if (previous[index]) root.style.setProperty(variable, previous[index])
    else root.style.removeProperty(variable)
  })
  // Recalcula antes de devolver las transiciones para que no animen la restauración.
  void getComputedStyle(elements[0]!).color
  still.remove()

  // Un icono que hereda el color de un elemento ya marcado no necesita marca propia.
  const set = new Set(changed)
  return changed.filter((element) => {
    if (!(element instanceof SVGElement)) return true
    for (let parent = element.parentElement; parent; parent = parent.parentElement) if (set.has(parent)) return false
    return true
  })
}
