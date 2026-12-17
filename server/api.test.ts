import assert from 'node:assert/strict'
import { once } from 'node:events'
import { test, type TestContext } from 'node:test'
import { seed, type Portfolio } from '../src/data/portfolio.ts'
import { createApi } from './api.ts'
import { portfolioSchema } from './schema.ts'

async function listen(t: TestContext, read: () => Promise<Portfolio>) {
  const server = createApi(read).listen(0, '127.0.0.1')
  t.after(() => { server.close() })
  await once(server, 'listening')
  const address = server.address()
  assert(address && typeof address === 'object')
  return 'http://127.0.0.1:' + address.port + '/portfolio'
}

test('public data is validated and unexpected fields are discarded', () => {
  const data = portfolioSchema.parse({ ...seed, internal: 'unused' })
  assert.deepEqual(data, seed)
  assert.throws(() => portfolioSchema.parse({ ...seed, survey: { ...seed.survey, sample: 1 } }))
  assert.throws(() => portfolioSchema.parse({ ...seed, profile: { ...seed.profile, github: 'javascript:void(0)' } }))
})

test('the public API reads fresh portfolio data and rejects writes', async t => {
  let calls = 0
  const url = await listen(t, async () => {
    calls++
    return { ...seed, profile: { ...seed.profile, role: 'Role ' + calls } }
  })
  for (const role of ['Role 1', 'Role 2']) {
    const response = await fetch(url)
    assert.equal(response.status, 200)
    const data = portfolioSchema.parse(await response.json())
    assert.equal(data.profile.role, role)
    assert.deepEqual(data.projects, seed.projects)
  }
  assert.equal((await fetch(url, { method: 'POST' })).status, 404)
  assert.equal(calls, 2)
})

test('database failures do not leak connection details', async t => {
  const url = await listen(t, async () => { throw new Error('private connection information') })
  const response = await fetch(url)
  assert.equal(response.status, 503)
  assert.deepEqual(await response.json(), { error: 'Portfolio temporarily unavailable' })
})
