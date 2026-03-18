/**
 * Auto-imports every image from src/assets/images/
 * Vite hashes filenames at build time for cache-busting.
 *
 * Usage:
 *   import { getImage } from '../assets/imageMap'
 *   <img src={getImage(product.image)} />
 */

const imageFiles = import.meta.glob(
  './images/*',
  { eager: true, import: 'default' }
)

// Build a map:  "blue ice.jpg"  →  resolved/hashed URL
export const imageMap = Object.fromEntries(
  Object.entries(imageFiles).map(([path, url]) => {
    // path looks like  "./images/blue ice.jpg"
    const filename = path.replace('./images/', '')
    return [filename, url]
  })
)

/**
 * Resolve a product image path to the correct URL.
 * Falls back gracefully if the file is missing.
 *
 * @param {string} imagePath  - value from products.js  e.g. "./images/blue ice.jpg"
 * @returns {string}          - usable <img src> value
 */
export function getImage(imagePath) {
  if (!imagePath) return ''

  // Strip any leading path so we just have the filename
  const filename = imagePath
    .replace('./images/', '')
    .replace('/images/', '')

  return imageMap[filename] ?? ''
}
