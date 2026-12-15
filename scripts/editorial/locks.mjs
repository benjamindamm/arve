// Compare the legacy barrier with the advisory lock sequence on an isolated database.
import assert from 'node:assert/strict'
import pg from 'pg'
const url = new URL(process.env.DATABASE_URI)
assert(url.hostname === '127.0.0.1' && url.pathname === '/arve_stability_benchmark')
const pool = new pg.Pool({ connectionString: url.href, max: 8 })
try {
  const clients = await Promise.all(Array.from({ length: 8 }, () => pool.connect()))
  for (const mode of ['global', 'system', 'content']) {
    const delays = [],
      start = performance.now()
    await Promise.all(
      clients.map(async (c, i) => {
        for (let j = 0; j < 10; j++) {
          await c.query('begin')
          const before = performance.now()
          if (mode === 'global') await c.query('select pg_advisory_xact_lock(198734,1011)')
          else {
            await c.query('select pg_advisory_xact_lock_shared(198739,1)')
            const fn = mode === 'system' ? 'pg_advisory_xact_lock' : 'pg_advisory_xact_lock_shared'
            await c.query('select ' + fn + '(198738,$1)', [(i % 2) + 1])
          }
          await c.query('select pg_advisory_xact_lock(198735,$1)', [i + 1])
          delays.push(performance.now() - before)
          await c.query('select pg_sleep(0.02)')
          await c.query('commit')
        }
      }),
    )
    const seconds = (performance.now() - start) / 1000
    console.log(mode, {
      transactionsPerSecond: Math.round(delays.length / seconds),
      p95ms: Math.round(delays.sort((a, b) => a - b)[Math.ceil(delays.length * 0.95) - 1]),
    })
  }
  for (const client of clients) client.release()
} finally {
  await pool.end()
}
