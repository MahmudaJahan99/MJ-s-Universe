/** A box in viewport (CSS pixel) coordinates. */
export interface ScreenRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface SvgBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Converts a box from viewBox units to its current position on screen. */
export const getScreenRect = (
  svg: SVGSVGElement,
  box: SvgBox,
): ScreenRect | null => {
  // The matrix that maps viewBox units to viewport pixels.
  const matrix = svg.getScreenCTM();
  if (!matrix) return null; // e.g. the SVG is not being rendered

  // Our map is never rotated or skewed, so scale + offset is enough.
  return {
    left: box.x * matrix.a + matrix.e,
    top: box.y * matrix.d + matrix.f,
    width: box.width * matrix.a,
    height: box.height * matrix.d,
  };
};
