/**
 * Values that have to agree between JS and CSS.
 *
 * The breakpoint is duplicated by necessity: CSS custom properties are
 * not allowed inside an @media prelude, so `768px` is written literally
 * in every component's mobile block. This is the JS mirror of it.
 * If it changes, it changes in both places.
 */
export const MOBILE_BREAKPOINT = 768
export const MOBILE_QUERY = `(max-width: ${MOBILE_BREAKPOINT}px)`

/** Pointer devices that actually support hover, as opposed to touch. */
export const HOVER_QUERY = '(hover: hover)'

/** Project grid column count, by viewport. */
export const COLUMNS_MOBILE = 2
export const COLUMNS_DESKTOP = 3
