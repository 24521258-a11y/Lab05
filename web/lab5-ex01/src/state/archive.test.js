import assert from 'node:assert/strict'
import { test } from 'node:test'
import { archiveReducer, deriveArchive } from './archive.js'
import { initialState } from './appReducer.js'

const state = Object.freeze({ ...initialState, evidenceList: Object.freeze([...initialState.evidenceList]) })

test('paging clamps both bounds, normalizes size and leaves input order intact', () => {
  const end = deriveArchive({ ...state, currentPage: 999 })
  assert.equal(end.page, 3)
  assert.equal(end.items.length, 3)
  assert.equal(end.items[0], state.evidenceList[12])
  assert.equal(deriveArchive({ ...state, currentPage: -3, pageSize: 0 }).page, 1)
  assert.equal(deriveArchive({ ...state, currentPage: NaN }).size, 6)
})

test('combines player and tag and clamps an empty result to page one', () => {
  const results = deriveArchive({ ...state, playerFilter: 'Nova', filterTag: 'Calibration' })
  assert.equal(results.total, 2)
  assert.ok(results.items.every(({ player, tag }) => player === 'Nova' && tag === 'Calibration'))
  const empty = deriveArchive({ ...state, currentPage: 5, playerFilter: 'missing' })
  assert.deepEqual([empty.items, empty.page, empty.pageCount], [[], 1, 0])
})

test('filters and size changes reset page and invalid changes preserve identity', () => {
  const last = archiveReducer(state, { type: 'SET_PAGE', payload: 3 })
  for (const [type, payload] of [['SET_FILTER_TAG', 'Timing'], ['SET_PLAYER_FILTER', 'Vega'], ['SET_PAGE_SIZE', 3]]) {
    assert.equal(archiveReducer(last, { type, payload }).currentPage, 1)
  }
  assert.equal(archiveReducer(last, { type: 'SET_PAGE_SIZE', payload: 0 }), last)
})
