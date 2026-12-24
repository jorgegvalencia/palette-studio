/**
 * Variantes de estado añadidas a Button, Badge y Alert.
 * Las clases van escritas enteras para que Tailwind las detecte.
 */
export const solidStates = {
  info: 'bg-info text-info-foreground',
  success: 'bg-success text-success-foreground',
  warning: 'bg-warning text-warning-foreground',
  danger: 'bg-destructive text-destructive-foreground',
  magic: 'bg-magic text-magic-foreground',
  'magic-gradient': 'bg-(image:--magic-gradient) text-magic-foreground',
}

export const subtleStates = {
  'info-subtle': 'bg-info-subtle text-info-subtle-foreground',
  'success-subtle': 'bg-success-subtle text-success-subtle-foreground',
  'warning-subtle': 'bg-warning-subtle text-warning-subtle-foreground',
  'danger-subtle': 'bg-destructive-subtle text-destructive-subtle-foreground',
  'magic-subtle': 'bg-magic-subtle text-magic-subtle-foreground',
}

const withHover = <T extends Record<string, string>>(variants: T) =>
  Object.fromEntries(
    Object.entries(variants).map(([name, classes]) => [name, `${classes} hover:brightness-95`]),
  ) as T

export const buttonStates = { ...withHover(solidStates), ...withHover(subtleStates) }
export const badgeStates = { ...solidStates, ...subtleStates }

/** En los alerts la descripción hereda el color del texto para mantener el contraste. */
export const alertStates = Object.fromEntries(
  Object.entries(badgeStates).map(([name, classes]) => [
    name,
    `${classes} border-transparent *:data-[slot=alert-description]:text-current`,
  ]),
) as typeof badgeStates

/**
 * Clases de los toasts por tipo (`toast.success`, `toast.error`…).
 * Llevan `!` para ganar al estilo propio de Sonner, que además pinta la descripción en gris.
 */
export const toastStates = {
  info: '!bg-info-subtle !text-info-subtle-foreground !border-info [&_[data-description]]:!text-current',
  success: '!bg-success-subtle !text-success-subtle-foreground !border-success [&_[data-description]]:!text-current',
  warning: '!bg-warning-subtle !text-warning-subtle-foreground !border-warning [&_[data-description]]:!text-current',
  error: '!bg-destructive-subtle !text-destructive-subtle-foreground !border-destructive [&_[data-description]]:!text-current',
}

/** Color de la barra de Progress; la pista se queda en `muted`. */
export const progressStates = {
  info: 'bg-info',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-destructive',
}
