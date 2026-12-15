import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fingerprint } from '../editorial/evidence'
import type { ContinuityStore, Index } from '../editorial/continuity'

// Private operator mount. Read one atomic snapshot per request, never cache across revocations.
export const continuityStore: ContinuityStore = {
  async read() {
    const dir = process.env.ARVE_CONTINUITY_DIR
    if (!dir) return
    try {
      const { index, digest }: { index: Index; digest: string } = JSON.parse(
        await readFile(join(dir, 'active.json'), 'utf8'),
      )
      if (index.schema === 1 && index.entries && fingerprint(index) === digest) return index
    } catch {
      /* Absent or incomplete proof cannot extend an approval. */
    }
  },
}
