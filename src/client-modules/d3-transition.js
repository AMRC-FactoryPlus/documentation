/*
 * Factory+ documentation
 * Installs selection.transition() for Mermaid's hover tooltips.
 * The d3 package is marked side-effect free, so webpack drops the
 * import that would otherwise install it.
 */
import "d3-transition";
