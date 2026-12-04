import assert from 'node:assert/strict'
import { test } from 'node:test'
import { appReducer, initialState } from './appReducer.js'

test('starts on Reels in dark mode', () => {
  const { theme, activeTab } = initialState
  assert.deepEqual({ theme, activeTab }, { theme: 'dark', activeTab: 'reels' })
})

test('toggles theme in both directions and preserves the selected tab', () => {
  const dark = Object.freeze({ ...initialState, activeTab: 'evidence' })
  const action = Object.freeze({ type: 'TOGGLE_THEME' })
  const light = appReducer(dark, action)

  assert.notStrictEqual(light, dark)
  assert.deepEqual(light, { ...dark, theme: 'light', activeTab: 'evidence' })
  assert.deepEqual(appReducer(Object.freeze(light), action), dark)
  assert.equal(dark.theme, 'dark')
})

test('switches tabs and preserves theme and other state fields', () => {
  const metadata = Object.freeze({ source: 'demo' })
  const start = Object.freeze({ ...initialState, theme: 'light', metadata })
  const action = Object.freeze({ type: 'SET_ACTIVE_TAB', tab: 'evidence' })
  const evidence = appReducer(start, action)

  assert.notStrictEqual(evidence, start)
  assert.equal(evidence.activeTab, 'evidence')
  assert.equal(evidence.theme, 'light')
  assert.strictEqual(evidence.metadata, metadata)
  assert.deepEqual(
    appReducer(Object.freeze(evidence), { type: 'SET_ACTIVE_TAB', tab: 'reels' }),
    start,
  )
})

test('preserves state identity for invalid, duplicate, and unknown actions', () => {
  const state = Object.freeze({ ...initialState })

  for (const action of [
    { type: 'SET_ACTIVE_TAB', tab: 'archive' },
    { type: 'SET_ACTIVE_TAB' },
    { type: 'SET_ACTIVE_TAB', tab: 'reels' },
    { type: 'UNKNOWN' },
  ]) {
    assert.strictEqual(appReducer(state, Object.freeze(action)), state)
  }
})
