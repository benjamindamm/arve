import assert from 'node:assert/strict'

// Use the same labelled menus as someone working in Studio, including on touch.
export async function viewMode(page, name) {
  await page.getByRole('button', { name: /^Ansicht · / }).click()
  await page.getByRole('menuitem', { name, exact: true }).click()
}

export async function tool(page, name) {
  await page.getByRole('button', { name: 'Werkzeuge', exact: true }).click()
  await page.getByRole('menuitem', { name: new RegExp('^' + name + '(?: [0-9]+)?$') }).click()
}

// Both versions stay anchored to their panes. The previous/next buttons
// must stay under the finger when the primary action appears or changes.
export async function reviewLayout(page) {
  const targets = await page.locator('.pick-version, .resolve button').evaluateAll((items) =>
    items.map((el) => {
      const { left, top, width, height, right, bottom } = el.getBoundingClientRect()
      const label = el.getAttribute('aria-label') || el.innerText
      return {
        label,
        anchor: [left, top, height],
        right,
        primary: el.matches('.primary'),
        footer: el.closest('.resolve') !== null,
        fits:
          left >= 0 &&
          top >= 0 &&
          right <= innerWidth + 1 &&
          bottom <= innerHeight + 1 &&
          width >= 40 &&
          height >= 40 &&
          el.scrollWidth <= el.clientWidth + 1 &&
          getComputedStyle(el).whiteSpace === 'nowrap',
      }
    }),
  )
  assert.equal(targets.filter((item) => !item.footer).length, 2)
  assert(targets.filter((item) => item.primary).length <= 1)
  const footer = targets.filter((item) => item.footer)
  assert.equal(new Set(footer.map((item) => item.anchor[1])).size, 1)
  for (const [i, item] of footer.entries()) {
    if (i) assert(footer[i - 1].right <= item.anchor[0], JSON.stringify(footer))
  }
  for (const item of targets) assert(item.fits, JSON.stringify(item))
  return targets.filter((item) => !item.primary).map((item) => item.anchor)
}
