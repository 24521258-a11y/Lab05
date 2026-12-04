import { expect } from '@playwright/test'

export async function watchComponent(page, component) {
  const declaration = `function ${component}() {`
  const counter = `window.__renders${component}`
  await page.route(`**/src/components/${component}.jsx`, async (route) => {
    const response = await route.fetch()
    const source = await response.text()
    expect(source).toContain(declaration)

    // Count calls in the served component, including StrictMode's development calls.
    await route.fulfill({
      response,
      body: source.replace(declaration, `${declaration}\n  ${counter} = (${counter} ?? 0) + 1;`),
    })
  })

  return () => page.evaluate((target) => window[target] ?? 0, `__renders${component}`)
}
