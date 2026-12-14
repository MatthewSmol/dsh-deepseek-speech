import test from 'node:test'
import assert from 'node:assert/strict'
import { registerRoutes } from '../dist/lib/routes.js'

test('all plugin routes are anonymous at the DSH layer', () => {
  const routes = []
  const ctx = {
    webServer: {
      register(options) {
        routes.push(options)
        return () => {}
      },
    },
  }
  registerRoutes({
    ctx,
    config: {},
    settingsStore: {},
    history: {},
    getDeps: async () => ({}),
    logger: {},
  })
  assert.ok(routes.length > 0)
  for (const route of routes) assert.equal(route.auth, 'anonymous', route.path)
  assert.ok(routes.some((route) => route.path === '/dsh-voice/transcribe'))
  assert.ok(routes.some((route) => route.path === '/deepseek-speech/mcp'))
})
