# Palette Studio

Editor de paletas y tokens para sistemas de diseño, con vista previa en tiempo real sobre componentes de shadcn-vue.

**Demo:** https://palette-studio.valgojo.com

![Palette Studio](public/og.png)

## Qué hace

- **Tres capas de tokens:** primitivas (`--p-*`), semánticas (`--brand-*`) y puente (las variables de shadcn-vue).
- **Color, tipografía, espaciado, radios y sombras**, en tema claro y oscuro.
- **Escalas generadas** a partir del tono 500, siguiendo las pautas de Refactoring UI, y colores propios.
- **Color libre** en las semánticas, con la opción de guardarlo como primitiva.
- **Presets de estilo** y fuentes de Google Fonts.
- **Catálogo de componentes** con ejemplos, y resaltado de los que usan un color.
- **Mapa** de qué variable usa a cuál, **buscador de variables** y avisos de contraste.
- **Exportación** a CSS para shadcn-vue en HEX, HSL u OKLCH, completa o por selección.

La paleta se guarda en el navegador (`localStorage`); no hay servidor ni cuentas.

Los criterios de diseño de los tokens están en [docs/tokens.md](docs/tokens.md).

## Tecnología

Vue 3, TypeScript, Vite, Tailwind CSS 4, shadcn-vue (Reka UI), Pinia, culori y Vitest.

## Desarrollo

Requiere la versión de Node indicada en `.node-version` y pnpm.

```bash
pnpm install
pnpm dev
```

| Orden | Qué hace |
|---|---|
| `pnpm dev` | Servidor de desarrollo |
| `pnpm test` | Pruebas |
| `pnpm build` | Comprueba los tipos y compila en `dist/` |
| `pnpm preview` | Sirve la compilación |

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/tokens` | Modelo de tokens, generación de escalas, CSS, presets y exportación |
| `src/stores` | Estado de la paleta y persistencia |
| `src/workspace` | Grupos del panel, mapa y búsqueda |
| `src/components` | Editor, panel, catálogo y componentes de shadcn-vue (`ui`) |

## Despliegue

Es una aplicación estática: `pnpm build` genera `dist/`, que puede servir cualquier servidor web. La demo está en un VPS con Coolify.

`VITE_SITE_URL` (en `.env`) es la dirección pública, sin barra final, y hace absolutas la imagen y la URL de Open Graph. Para publicarla en otro dominio, cambia ese valor o define la variable al compilar.
