// Sizes a logo so every brand looks equally weighted: each logo covers about the same area,
// so a long word-mark is drawn shorter than a square badge. `ratio` is width divided by height.
// The result is in pixels on a wide screen; the page scales it down on phones.
export function logoSize(ratio, area = 4000, maxH = 60, maxW = 200) {
  let height = Math.sqrt(area / ratio)
  let width = height * ratio
  if (height > maxH) {
    height = maxH
    width = height * ratio
  }
  if (width > maxW) {
    width = maxW
    height = width / ratio
  }
  return { width: Math.round(width), height: Math.round(height) }
}
