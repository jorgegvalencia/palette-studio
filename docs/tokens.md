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

- Dos secciones: **Tokens** y **Mapa**.
- **Tokens**: a la izquierda, un panel con las tres capas (primitivas, semánticas y puente) por categoría,
  en grupos plegables; a la derecha, el catálogo completo de componentes con su índice (un desplegable
  si no cabe).
- **Resaltar** es opcional y viene apagado. Marca en la pestaña visible lo que usa el color seleccionado
  (`src/preview/probe.ts`) siguiendo las referencias (`src/tokens/dependencies.ts`), permite saltar entre
  componentes y ocultar el resto. Lo que solo se ve en hover o foco no se detecta.
- Los componentes que hay que abrir (diálogos, menús, desplegables, toasts…) tienen además una **vista fija**.
- **Mapa** dibuja, por categoría, qué primitiva usa cada semántica y qué semántica usa cada variable
  puente (`src/workspace/graph.ts`). Solo aparecen las primitivas en uso, en el tema que se esté viendo.

## Buscador de variables

El campo de la parte superior del panel busca en las tres capas y todas las categorías. Muestra las variables que contienen todas las palabras escritas; si no hay ninguna, hace una búsqueda aproximada. Al elegir un resultado (o pulsar Intro para el primero) el panel va a su capa, categoría y grupo, y la deja seleccionada.

## Color libre en las semánticas

El selector de cada semántica de color permite, además de elegir una primitiva, escoger cualquier color. Se aplica al momento y se guarda como HEX en esa semántica y tema, sin depender de ninguna primitiva (al exportar se escribe el valor directamente).

Desde el mismo selector se puede añadir a las primitivas con un nombre: se crea una escala con ese color como 500 y la semántica pasa a apuntar a `--p-{nombre}-500`.

## Presets de estilo

El botón «Presets» ofrece nueve puntos de partida: Clásico, Minimalista, Neobrutalista, Suave, Editorial, Terminal, Suizo, Orgánico y Lujo oscuro. Cada uno se define en `src/tokens/presets.ts` como lo que cambia respecto a los valores por defecto (colores base, semánticas, radios, sombras y tipografía).

Las familias están en `src/tokens/fonts.ts`; las de Google Fonts se cargan en `src/style.css` y la exportación solo importa las que usan el texto o los titulares.

Aplicar uno sustituye las tres capas, incluido el puente; los colores añadidos se conservan. El punto de referencia de «modificado» y de restablecer sigue siendo Clásico.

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
