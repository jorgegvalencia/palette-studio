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

## Exportación

El CSS exportado sustituye la hoja principal de un proyecto creado con `shadcn-vue init`:

- El `@theme inline` se lee de `src/style.css` y las variantes de `src/shadcn-variants.css`, en
  `src/tokens/export.ts`. Las variantes van incluidas porque `init` no las añade.
- El proyecto necesita `tailwindcss` y `tw-animate-css`, que `init` ya instala.
- No incluye las variantes de estado de `src/lib/stateVariants.ts`.

## Fuera de la primera versión

Importar paletas, compartirlas por URL, exportar JSON y deshacer/rehacer.
