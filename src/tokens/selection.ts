/** Qué variables salen en una exportación parcial. */
import type { TokenSet } from './css'
import { BRIDGE } from './bridge'
import { tokenReferences } from './dependencies'

/**
 * A partir de los tokens elegidos (`--p-*` y `--brand-*`), añade las primitivas de las que dependen
 * en cualquiera de los dos temas y las variables puente cuyos destinos han quedado incluidos.
 */
export function includedVariables(tokens: TokenSet, selected: Iterable<string>): Set<string> {
  const { semantic, bridge = BRIDGE, system } = tokens
  const themes = [semantic.light, semantic.dark].map((mapping) =>
    tokenReferences({ semantic: mapping, bridge, system: system.semantic }),
  )
  const included = new Set(selected)

  for (const token of [...included]) {
    if (token.startsWith('--brand-'))
      for (const references of themes) for (const target of references.get(token) ?? []) included.add(target)
  }

  // El puente nunca arrastra semánticas: solo sale si lo que necesita ya está.
  for (const [variable, targets] of themes[0]!) {
    if (variable.startsWith('--p-') || variable.startsWith('--brand-')) continue
    if (targets.every((target) => included.has(target))) included.add(variable)
  }
  return included
}
