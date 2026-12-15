import assert from 'node:assert/strict'
import { posix } from 'node:path'
import { crc32 } from 'node:zlib'

// The same policy applies to files from editors, branch imports and Studio uploads.
export const picturePath = /^assets\/[a-zA-Z0-9][\w.-]{0,159}\.(png|jpe?g|webp)$/i
export const maxImage = 5 * 1024 * 1024
const reasonable = (width, height) =>
  width > 0 && height > 0 && width <= 8192 && height <= 8192 && width * height <= 24_000_000

function pngSize(bytes) {
  if (bytes.readUInt32BE(8) !== 13 || !reasonable(bytes.readUInt32BE(16), bytes.readUInt32BE(20)))
    return false
  let data = false
  for (let start = 8; start + 12 <= bytes.length;) {
    const size = bytes.readUInt32BE(start)
    const end = start + 8 + size
    if (end + 4 > bytes.length || crc32(bytes.subarray(start + 4, end)) !== bytes.readUInt32BE(end))
      return false
    const kind = bytes.toString('ascii', start + 4, start + 8)
    if (kind === 'IDAT' && size) data = true
    if (kind === 'IEND') return data && size === 0 && end + 4 === bytes.length
    if (kind === 'acTL' || (kind === 'IHDR' && start !== 8)) return false
    start = end + 4
  }
  return false
}
function jpegSize(bytes) {
  for (let i = 2; i + 8 < bytes.length;) {
    if (bytes[i] !== 255) return false
    while (bytes[i] === 255) i++
    const kind = bytes[i++]
    if (i + 2 >= bytes.length) return false
    const length = bytes.readUInt16BE(i)
    if (length < 2 || i + length > bytes.length) return false
    if ([192, 193, 194].includes(kind))
      return (
        length >= 8 &&
        reasonable(bytes.readUInt16BE(i + 5), bytes.readUInt16BE(i + 3)) &&
        bytes.indexOf(Buffer.from([255, 218]), i + length) > 0
      )
    i += length
  }
  return false
}
function webpSize(bytes) {
  if (bytes.length < 30) return false
  for (let start = 12; start + 8 <= bytes.length;) {
    const kind = bytes.toString('ascii', start, start + 4)
    const length = bytes.readUInt32LE(start + 4)
    start += 8
    if (start + length > bytes.length) return false
    if (
      kind === 'VP8X' &&
      (length !== 10 ||
        bytes[start] & 2 ||
        !reasonable(bytes.readUIntLE(start + 4, 3) + 1, bytes.readUIntLE(start + 7, 3) + 1))
    )
      return false
    if (kind === 'VP8L' && length > 5 && bytes[start] === 47) {
      const bits = bytes.readUInt32LE(start + 1)
      return reasonable((bits & 16383) + 1, ((bits >>> 14) & 16383) + 1)
    }
    if (kind === 'VP8 ' && length > 10 && bytes.readUIntBE(start + 3, 3) === 0x9d012a)
      return reasonable(bytes.readUInt16LE(start + 6) & 16383, bytes.readUInt16LE(start + 8) & 16383)
    start += length + (length % 2)
  }
  return false
}

export function imageType(file, bytes) {
  assert(picturePath.test(file), 'Unzulässiger Bildpfad')
  assert(bytes?.length, 'Fehlendes Bild ' + file)
  assert(bytes.length <= maxImage, 'Bild grösser als 5 MB')
  const ext = posix.extname(file).toLowerCase()
  const png =
    bytes.length >= 45 &&
    bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a' &&
    bytes.toString('ascii', 12, 16) === 'IHDR' &&
    bytes.toString('ascii', -8 + bytes.length, bytes.length - 4) === 'IEND'
  const webp =
    bytes.length >= 24 &&
    bytes.toString('ascii', 0, 4) === 'RIFF' &&
    bytes.toString('ascii', 8, 15) === 'WEBPVP8' &&
    bytes.readUInt32LE(4) === bytes.length - 8
  const jpg =
    bytes.length >= 20 &&
    bytes.subarray(0, 3).toString('hex') === 'ffd8ff' &&
    bytes.readUInt16BE(bytes.length - 2) === 0xffd9
  if (ext === '.png' && png && pngSize(bytes)) return 'image/png'
  if (ext === '.webp' && webp && webpSize(bytes)) return 'image/webp'
  if (['.jpg', '.jpeg'].includes(ext) && jpg && jpegSize(bytes)) return 'image/jpeg'
  throw Error('Bildformat oder Datei ungültig · ' + file)
}

export function pictures(file, sections) {
  const images = []
  for (const [index, section] of sections.entries()) {
    if (!section.text?.includes('![')) continue
    const pattern = /!\[([^\]\n]*)\]\(([^\s()]+)(?: "([^"\n]*)")?\)/g
    for (const match of section.text.matchAll(pattern)) {
      const [raw, alt, href, credit] = match
      const path = posix.join(posix.dirname(file), href)
      assert(
        picturePath.test(path) && posix.relative(posix.dirname(file), path) === href,
        file + ' · Bitte ein lokales Bild unter assets/ verwenden.',
      )
      images.push({
        raw,
        offset: match.index,
        path,
        href,
        alt,
        credit,
        section: section.name ?? 'intro',
        index,
      })
    }
    assert(!section.text.replace(pattern, '').includes('!['), file + ' · Unbekannter Bildverweis')
  }
  return images
}
