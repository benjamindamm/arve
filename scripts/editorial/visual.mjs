import sharp from 'sharp'
import assert from 'node:assert/strict'

// The approved commit is rendered on the same host, browser and viewport.
export async function compareScreens(reference, candidate) {
  const results = []
  for (const group of [
    'dashboard',
    'tree',
    ...['alpha', 'beta'].flatMap((s) => ['preview', 'compare', 'editor'].map((view) => s + '-' + view)),
  ]) {
    for (const width of [320, 390, 768, 1024, 1440]) {
      const name = group + '-' + width + '.png'
      const read = (root) =>
        sharp(root + '/' + name)
          .removeAlpha()
          .raw()
          .toBuffer()
      const [a, b] = await Promise.all([read(reference), read(candidate)])
      assert.equal(a.length, b.length, name)
      const diff = Buffer.alloc(a.length)
      let changed = 0
      for (let i = 0; i < a.length; i += 3) {
        const delta = Math.max(...[0, 1, 2].map((c) => Math.abs(a[i + c] - b[i + c])))
        if (delta > 24) {
          diff[i] = 255
          changed++
        }
      }
      const fraction = (changed * 3) / a.length
      if (changed)
        await sharp(diff, { raw: { width, height: 900, channels: 3 } })
          .png()
          .toFile(candidate + '/diff-' + name)
      results.push({ name, fraction, accepted: fraction < 0.005 })
    }
  }
  return results
}
