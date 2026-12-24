# Sistema de tokens

Criterios acordados para la app. La paleta sigue las guidelines de Refactoring UI.

## Capas

| Capa | Prefijo | Ejemplo |
|---|---|---|
| Primitivas | `--p-` | `--p-blue-600` |
| Semánticas | `--brand-` | `--brand-primary: var(--p-blue-600)` |
| Puente (shadcn-vue) | sin prefijo | `--primary: var(--brand-primary)` |

- En los pares semánticos el nombre sin sufijo es el fondo y `-fg` el texto.
- El puente conserva los nombres de shadcn-vue (`-foreground`).
- `surface` / `surface-fg` son el fondo y el texto de la página (`--background` / `--foreground`).
- Estados: `info`, `success`, `warning`, `danger` y `magic`, cada uno sólido y `-subtle`.
- `magic` incluye un degradado (`--magic-gradient`).

## Hecho

- Editor de las tres capas, con nombre de variable, marca de modificada y restaurar.
- Colores primitivos propios: nombre y base, con sus tonos 100–900. Al eliminar uno, las semánticas
  que lo usaban vuelven al valor por defecto.
- Las variables puente se eligen con una búsqueda aproximada (`src/lib/fuzzy.ts`).
- Tipografía, espaciado, sombras y radios en las tres capas (puente fijo).
- Los espacios con nombre (`--spacing-card`…) solo afectan a layouts propios; los componentes de
  shadcn-vue siguen la unidad base `--spacing`.
- Catálogo, sección de estados, ejemplos (dashboard y ajustes) y vista de tokens.
- Las variantes de estado de Button, Badge y Alert (`src/lib/stateVariants.ts`) son propias de la app.
- HEX y HSL, claro y oscuro, avisos de contraste y persistencia en `localStorage`.
- Exportación (copiar o descargar) en HEX, HSL u OKLCH.

## Organización de la pantalla

- Cinco secciones: **Primitivas**, **Semánticas y puente**, **Todas**, **Mapa** y **Vista completa**
  (el catálogo entero).
- **Todas** reúne en una página las variables semánticas y puente de todas las categorías, editables.
- **Mapa** dibuja, por categoría, qué primitiva usa cada semántica y qué semántica usa cada variable
  puente (`src/workspace/graph.ts`). Solo aparecen las primitivas en uso, en el tema que se esté viendo.
- En las dos primeras: categorías arriba, grupos a la izquierda, editor y elementos afectados lado a lado.
- A qué afecta cada token se calcula siguiendo las referencias (`src/tokens/dependencies.ts`). Lo único
  declarado a mano son las variables de cada ejemplo (`src/preview/specimens.ts`): al añadir un ejemplo
  o usar una variable nueva en él, hay que anotarla ahí.
- Con un token de color seleccionado se marcan además los elementos concretos que lo usan
  (`src/preview/probe.ts`): se sustituyen sus variables un instante y se compara qué estilos cambian.
  No ve los estados hover o foco ni los pseudoelementos.

## Exportación

Se puede exportar solo una parte, marcando tokens primitivos y semánticos por categoría. Lo necesario se
añade solo (`src/tokens/selection.ts`): las primitivas de cada semántica marcada, en ambos temas, y las
variables puente cuyos destinos estén incluidos. Lo no marcado se quita también de `@theme` y de la capa
base, para que el CSS siga compilando; los componentes que lo usen no se verán igual.

El CSS exportado sustituye la hoja principal de un proyecto creado con `shadcn-vue init`:

- El `@theme inline` se lee de `src/style.css` y las variantes de `src/shadcn-variants.css`, en
  `src/tokens/export.ts`. Las variantes van incluidas porque `init` no las añade.
- El proyecto necesita `tailwindcss` y `tw-animate-css`, que `init` ya instala.
- Los colores añadidos por el usuario se declaran también como `--color-{nombre}-{tono}`, así que tienen
  clases de Tailwind (`bg-teal-500`). Las escalas de serie no, para no pisar las de Tailwind.
- No incluye las variantes de estado de `src/lib/stateVariants.ts`.

## Fuera de la primera versión

Importar paletas, compartirlas por URL, exportar JSON y deshacer/rehacer.
