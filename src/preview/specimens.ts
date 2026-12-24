/** Ejemplos de la vista previa y las variables que se notan en cada uno. */

const words = (list: string) => list.trim().split(/\s+/)

export const SPECIMENS = [
  {
    id: 'buttons',
    title: 'Botones',
    variables: words(`primary primary-foreground secondary secondary-foreground background foreground accent
      accent-foreground muted border input ring destructive radius font-sans text-sm text-sm--line-height
      font-weight-medium spacing elevation-xs`),
  },
  {
    id: 'actions',
    title: 'Grupos y toggles',
    variables: words(`background foreground border input muted secondary secondary-foreground ring
      radius text-sm font-weight-medium spacing elevation-xs`),
  },
  {
    id: 'badges',
    title: 'Badges',
    variables: words(`primary primary-foreground secondary secondary-foreground border foreground destructive
      text-xs text-xs--line-height font-weight-medium spacing`),
  },
  {
    id: 'form',
    title: 'Formulario',
    variables: words(`input ring border background foreground muted muted-foreground primary primary-foreground
      destructive radius text-sm text-base font-weight-medium spacing elevation-xs`),
  },
  {
    id: 'controls',
    title: 'Más controles',
    variables: words(`input ring border background foreground muted muted-foreground primary
      primary-foreground secondary secondary-foreground radius text-sm text-base spacing elevation-xs`),
  },
  {
    id: 'dates',
    title: 'Calendario y fechas',
    variables: words(`card background foreground primary primary-foreground accent accent-foreground muted
      muted-foreground border input radius text-sm font-weight-medium spacing elevation-xs`),
  },
  {
    id: 'card',
    title: 'Card',
    variables: words(`card card-foreground muted-foreground border foreground radius elevation-sm text-sm
      text-base font-weight-medium spacing heading-font font-sans`),
  },
  {
    id: 'surfaces',
    title: 'Superficies',
    variables: words('background foreground muted muted-foreground accent accent-foreground card card-foreground border'),
  },
  {
    id: 'navigation',
    title: 'Navegación',
    variables: words(`foreground muted muted-foreground border input background primary primary-foreground
      radius text-sm text-xs font-weight-medium spacing elevation-xs`),
  },
  {
    id: 'content',
    title: 'Accordion y avatar',
    variables: words(`border foreground muted muted-foreground primary primary-foreground background radius
      text-sm font-weight-medium spacing`),
  },
  {
    id: 'alerts',
    title: 'Avisos',
    variables: words(`card card-foreground destructive muted-foreground border radius text-sm font-weight-medium
      spacing info-subtle info-subtle-foreground success-subtle
      success-subtle-foreground warning-subtle warning-subtle-foreground destructive-subtle
      destructive-subtle-foreground`),
  },
  {
    id: 'feedback',
    title: 'Progreso, carga y toast',
    variables: words(`primary primary-foreground muted popover popover-foreground muted-foreground
      border radius elevation-lg text-sm text-xs font-weight-medium spacing info success warning destructive
      info-subtle info-subtle-foreground success-subtle
      success-subtle-foreground warning-subtle warning-subtle-foreground destructive-subtle
      destructive-subtle-foreground`),
  },
  {
    id: 'table',
    title: 'Tabs y tabla',
    variables: words(`muted muted-foreground background foreground border secondary secondary-foreground
      success-subtle success-subtle-foreground warning-subtle warning-subtle-foreground destructive-subtle
      destructive-subtle-foreground text-sm font-weight-medium spacing radius elevation-sm`),
  },
  {
    id: 'chat',
    title: 'Chat y archivos',
    variables: words(`card card-foreground muted muted-foreground primary primary-foreground secondary
      secondary-foreground destructive border foreground radius text-sm text-xs font-weight-medium spacing`),
  },
  {
    id: 'overlays',
    title: 'Superposiciones',
    variables: words(`popover popover-foreground accent accent-foreground muted-foreground border foreground
      background radius elevation-md elevation-lg elevation-xl text-sm text-lg font-weight-semibold heading-font
      destructive destructive-foreground primary primary-foreground`),
  },
  {
    id: 'states',
    title: 'Estados',
    variables: words(`info info-foreground info-subtle info-subtle-foreground success success-foreground
      success-subtle success-subtle-foreground warning warning-foreground warning-subtle warning-subtle-foreground
      destructive destructive-foreground destructive-subtle destructive-subtle-foreground magic magic-foreground
      magic-subtle magic-subtle-foreground magic-gradient`),
  },
  {
    id: 'charts',
    title: 'Gráficas',
    variables: words(`chart-1 chart-2 chart-3 chart-4 chart-5 card card-foreground muted-foreground border radius
      text-sm text-xs elevation-sm`),
  },
  {
    id: 'sidebar',
    title: 'Sidebar',
    variables: words(`sidebar sidebar-foreground sidebar-primary sidebar-primary-foreground sidebar-accent
      sidebar-accent-foreground sidebar-border sidebar-ring radius text-sm`),
  },
  {
    id: 'typography',
    title: 'Jerarquía tipográfica',
    variables: words(`font-sans heading-font text-xs text-sm text-base text-lg text-xl text-2xl text-4xl
      text-xs--line-height text-sm--line-height text-base--line-height text-lg--line-height text-xl--line-height
      text-2xl--line-height text-4xl--line-height font-weight-normal font-weight-medium font-weight-semibold
      font-weight-bold foreground muted-foreground`),
  },
  {
    id: 'layout',
    title: 'Espaciado en uso',
    variables: words('spacing-inline spacing-field spacing-card spacing-section spacing card border radius'),
  },
  {
    id: 'elevation',
    title: 'Sombras y radios',
    variables: words('elevation-xs elevation-sm elevation-md elevation-lg elevation-xl radius card'),
  },
] as const

export type SpecimenId = (typeof SPECIMENS)[number]['id']

export const specimensFor = (variables: string[]) =>
  SPECIMENS.filter((specimen) => specimen.variables.some((variable) => variables.includes(variable)))
