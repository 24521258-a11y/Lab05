import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { useAppDispatch, useAppState, useTheme } from './appContexts.js'

for (const hook of [useAppState, useAppDispatch, useTheme]) {
  test(`${hook.name} reports a missing provider`, () => {
    function MissingProvider() {
      hook()
      return null
    }

    assert.throws(
      () => renderToString(createElement(MissingProvider)),
      { message: `${hook.name} must be used within an AppProvider` },
    )
  })
}
