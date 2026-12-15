// Checks every app route for horizontal overflow at three widths and both themes.
// Usage: node scripts/check-overflow.mjs [baseUrl] [--routes=/,/chefs] [--widths=390] [--themes=light,dark] [--verbose]
// The dev server must already be running; this script never starts it.
//
// What counts as a failure:
//   1. document.documentElement.scrollWidth > clientWidth (the real page overflow), OR
//   2. an element that extends past the viewport AND is not clipped by a fitting
//      ancestor whose overflow-x is hidden/clip/auto/scroll.
// Elements clipped by such an ancestor are reported, but do not fail the run.

import { chromium } from 'playwright'

const DEFAULT_BASE_URL = 'http://localhost:5173/sofra/'
const DEFAULT_WIDTHS = [390, 934, 1320]
const DEFAULT_THEMES = ['light', 'dark']
const VIEWPORT_HEIGHT = 900
const WAIT_AFTER_IDLE_MS = 600

// Every route handled in src/App.tsx (hash router, so each one becomes #<route>).
const ALL_ROUTES = [
  '/',
  '/favorites',
  '/offers',
  '/cart',
  '/chefs',
  '/dishes',
  '/orders',
  '/track',
  '/tracking',
  '/subscriptions',
  '/join-chef',
  '/profile',
  '/notifications',
  '/dashboard',
  '/chef-dashboard',
  '/privacy',
  '/faq',
  '/packages',
  '/points',
  '/dish-of-the-day',
  '/about',
  '/contact',
  '/map',
  '/terms',
  '/checkout',
  '/chef/1',
]

const args = process.argv.slice(2)
const option = (name) => {
  const prefix = `--${name}=`
  const found = args.find((value) => value.startsWith(prefix))
  return found ? found.slice(prefix.length) : undefined
}
const listOption = (name, fallback) => {
  const raw = option(name)
  if (!raw) return fallback
  return raw
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)
}
const baseArg = args.find((value) => !value.startsWith('--'))
const ROUTES = listOption('routes', ALL_ROUTES)
const WIDTHS = listOption('widths', DEFAULT_WIDTHS.map(String)).map(Number).filter(Number.isFinite)
const THEMES = listOption('themes', DEFAULT_THEMES)
const VERBOSE = args.includes('--verbose')

const parseBaseUrl = (value) => {
  let url
  try {
    url = new URL(value)
  } catch {
    throw new Error(`Invalid base URL: ${value}`)
  }
  if (!url.hash) url.hash = '#/'
  return url
}

const buildRouteUrl = (baseUrl, route) => {
  const url = new URL(baseUrl.href)
  url.hash = `#${route}`
  return url.href
}

// Runs inside the page. Returns the page-level overflow plus every element that
// leaves the viewport, with the ancestor chain needed to decide if it is clipped.
const measurePage = () => {
  const doc = document.documentElement
  const clientWidth = doc.clientWidth
  const scrollWidth = doc.scrollWidth
  const innerWidth = window.innerWidth
  const offenders = []

  const round = (value) => Math.round(value * 10) / 10

  for (const element of document.querySelectorAll('body *')) {
    const rect = element.getBoundingClientRect()
    const overflowRight = rect.right - clientWidth
    const overflowLeft = -rect.left
    const overflow = Math.max(overflowRight, overflowLeft)
    if (overflow <= 1) continue

    const rawClassName =
      typeof element.className === 'string'
        ? element.className
        : (element.className?.baseVal ?? '')
    const className = rawClassName.trim().replace(/\s+/g, ' ')
    const tag = element.tagName.toLowerCase()
    const text = (element.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 30)

    const chain = []
    let clippedBy = null
    let ancestor = element.parentElement
    while (ancestor) {
      const style = getComputedStyle(ancestor)
      const ancestorRect = ancestor.getBoundingClientRect()
      const fits =
        ancestorRect.left >= -1 && ancestorRect.right <= clientWidth + 1
      const ancestorClassName = (
        typeof ancestor.className === 'string'
          ? ancestor.className
          : (ancestor.className?.baseVal ?? '')
      )
        .trim()
        .replace(/\s+/g, ' ')
      const entry = {
        tag: ancestor.tagName.toLowerCase(),
        className: ancestorClassName,
        overflowX: style.overflowX,
        left: round(ancestorRect.left),
        right: round(ancestorRect.right),
        fits,
      }
      chain.push(entry)
      if (
        !clippedBy &&
        ['hidden', 'clip', 'auto', 'scroll'].includes(style.overflowX) &&
        fits
      ) {
        clippedBy = `${entry.tag}${entry.className ? `.${entry.className.split(' ')[0]}` : ''}`
      }
      ancestor = ancestor.parentElement
    }

    const nearestClassedAncestor = chain.find((item) => item.className)
    const ownSelector = `${tag}${className ? `.${className.split(' ').slice(0, 3).join('.')}` : ''}`
    const scope = nearestClassedAncestor
      ? `${nearestClassedAncestor.tag}.${nearestClassedAncestor.className.split(' ')[0]}`
      : 'body'

    offenders.push({
      tag,
      className,
      href: element.getAttribute('href'),
      text,
      left: round(rect.left),
      right: round(rect.right),
      width: round(rect.width),
      overflow: round(overflow),
      selector: `${ownSelector} in ${scope}`,
      clipped: Boolean(clippedBy),
      clippedBy,
      chain,
    })
  }

  offenders.sort((a, b) => b.overflow - a.overflow)

  return {
    scrollWidth,
    clientWidth,
    innerWidth,
    delta: scrollWidth - clientWidth,
    pageOverflows: scrollWidth > clientWidth,
    offenders,
  }
}

const addToGroup = (groups, key, value) => {
  if (!groups.has(key)) {
    groups.set(key, {
      routes: new Set(),
      themes: new Set(),
      count: 0,
      maxOverflow: 0,
      sample: value.sample,
      clippedBy: value.clippedBy,
    })
  }
  const group = groups.get(key)
  group.routes.add(value.route)
  group.themes.add(value.theme)
  group.count += 1
  group.maxOverflow = Math.max(group.maxOverflow, value.overflow)
}

const printChain = (chain) => {
  for (const item of chain) {
    console.log(
      `      ${item.tag}${item.className ? `.${item.className}` : ''} | overflow-x=${item.overflowX} | rect=[${item.left}, ${item.right}] | fits=${item.fits ? 'yes' : 'NO'}`,
    )
  }
}

const main = async () => {
  const baseUrl = parseBaseUrl(baseArg ?? DEFAULT_BASE_URL)
  console.log(`Base URL: ${baseUrl.href}`)
  console.log(
    `Routes: ${ROUTES.length} | widths: ${WIDTHS.join(', ')} | themes: ${THEMES.join(', ')}${VERBOSE ? ' | verbose' : ''}`,
  )
  console.log('')

  const browser = await chromium.launch()
  const combos = ROUTES.length * WIDTHS.length * THEMES.length
  let failures = 0
  let checked = 0

  const realGroups = new Map()
  const clippedGroups = new Map()
  const pageGroups = new Map()

  try {
    const page = await browser.newPage({
      viewport: { width: WIDTHS[0] ?? DEFAULT_WIDTHS[0], height: VIEWPORT_HEIGHT },
    })

    for (const route of ROUTES) {
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: VIEWPORT_HEIGHT })

        for (const theme of THEMES) {
          await page.goto(buildRouteUrl(baseUrl, route), { waitUntil: 'networkidle' })
          await page.evaluate((value) => {
            document.documentElement.dataset.theme = value
          }, theme)
          await page.waitForTimeout(WAIT_AFTER_IDLE_MS)

          const result = await page.evaluate(measurePage)
          const real = result.offenders.filter((item) => !item.clipped)
          const clipped = result.offenders.filter((item) => item.clipped)
          const failing = result.pageOverflows || real.length > 0

          if (failing) failures += 1
          checked += 1

          console.log(`=== ${route} | ${width} | ${theme} ===`)
          console.log(
            `page: documentElement.scrollWidth=${result.scrollWidth} clientWidth=${result.clientWidth} innerWidth=${result.innerWidth} -> ${
              result.pageOverflows
                ? `OVERFLOW +${result.delta}px`
                : 'no page overflow'
            }`,
          )

          if (real.length === 0) {
            console.log('real (unclipped) offenders: 0')
          } else {
            console.log(`real (unclipped) offenders: ${real.length}`)
            for (const item of real) {
              console.log(
                `  ${item.selector} | href=${item.href ?? '-'} | text="${item.text || '<empty>'}" | rect=[${item.left}, ${item.right}] | width=${item.width} | overflow=+${item.overflow}px`,
              )
              printChain(item.chain)
            }
          }

          if (clipped.length === 0) {
            console.log('clipped offenders: 0')
          } else if (VERBOSE) {
            console.log(`clipped offenders (not failures): ${clipped.length}`)
            for (const item of clipped) {
              console.log(
                `  ${item.selector} | clipped by ${item.clippedBy} | rect=[${item.left}, ${item.right}] | overflow=+${item.overflow}px`,
              )
              printChain(item.chain)
            }
          } else {
            const groupedClipped = new Map()
            for (const item of clipped) {
              const key = `${item.selector}||${item.clippedBy}`
              if (!groupedClipped.has(key)) {
                groupedClipped.set(key, {
                  selector: item.selector,
                  clippedBy: item.clippedBy,
                  count: 0,
                  sample: item,
                })
              }
              groupedClipped.get(key).count += 1
            }
            console.log(
              `clipped offenders (not failures): ${clipped.length} in ${groupedClipped.size} group(s)`,
            )
            for (const group of groupedClipped.values()) {
              console.log(
                `  ${group.selector} x${group.count} | clipped by ${group.clippedBy} | sample rect=[${group.sample.left}, ${group.sample.right}] overflow=+${group.sample.overflow}px`,
              )
            }
          }
          console.log('')

          if (result.pageOverflows) {
            const key = `${width}||${result.delta}`
            if (!pageGroups.has(key)) {
              pageGroups.set(key, {
                width,
                delta: result.delta,
                routes: new Set(),
                themes: new Set(),
                samples: [],
              })
            }
            const group = pageGroups.get(key)
            group.routes.add(route)
            group.themes.add(theme)
            if (group.samples.length < 3) {
              group.samples.push(`${result.scrollWidth}/${result.clientWidth}`)
            }
          }

          for (const item of real) {
            const key = `${item.selector}||${width}`
            addToGroup(realGroups, key, {
              route,
              theme,
              overflow: item.overflow,
              sample: item,
            })
          }

          for (const item of clipped) {
            const key = `${item.selector}||${width}||${item.clippedBy}`
            addToGroup(clippedGroups, key, {
              route,
              theme,
              overflow: item.overflow,
              clippedBy: item.clippedBy,
              sample: item,
            })
          }
        }
      }
    }
  } finally {
    await browser.close()
  }

  console.log('')
  console.log('======================================================================')
  console.log('REAL PAGE OVERFLOW (documentElement.scrollWidth > clientWidth)')
  console.log('grouped by width + delta; routes/themes listed once per group')
  console.log('======================================================================')
  if (pageGroups.size === 0) {
    console.log('(none)')
  } else {
    console.log('| width | delta | routes | themes | samples (scroll/client) |')
    console.log('|-------|-------|--------|--------|-------------------------|')
    for (const group of pageGroups.values()) {
      console.log(
        `| ${group.width} | +${group.delta}px | ${[...group.routes].join(', ')} | ${[...group.themes].join(', ')} | ${group.samples.join(' ')} |`,
      )
    }
  }

  console.log('')
  console.log('======================================================================')
  console.log('REAL FAILURES (unclipped elements) — grouped by selector + width')
  console.log('======================================================================')
  if (realGroups.size === 0) {
    console.log('(none)')
  } else {
    console.log('| selector | width | routes | themes | count | max overflow |')
    console.log('|----------|-------|--------|--------|-------|--------------|')
    for (const [key, group] of realGroups) {
      const [selector, width] = key.split('||')
      console.log(
        `| ${selector} | ${width} | ${[...group.routes].join(', ')} | ${[...group.themes].join(', ')} | ${group.count} | +${group.maxOverflow}px |`,
      )
    }
  }

  console.log('')
  console.log('======================================================================')
  console.log('CLIPPED ELEMENTS (not failures) — grouped by selector + width + clipper')
  console.log('======================================================================')
  if (clippedGroups.size === 0) {
    console.log('(none)')
  } else {
    console.log('| selector | width | clipped by | routes | count | sample |')
    console.log('|----------|-------|------------|--------|-------|--------|')
    for (const [key, group] of clippedGroups) {
      const [selector, width] = key.split('||')
      console.log(
        `| ${selector} | ${width} | ${group.clippedBy} | ${[...group.routes].join(', ')} | ${group.count} | rect=[${group.sample.left}, ${group.sample.right}] +${group.sample.overflow}px |`,
      )
    }
  }

  console.log('')
  console.log(`Checked ${checked}/${combos} route/width/theme combinations.`)
  if (failures > 0) {
    console.log(`Failing combinations: ${failures}`)
    process.exitCode = 1
  } else {
    console.log('Failing combinations: 0')
  }
}

main().catch((error) => {
  console.error('check-overflow failed:', error)
  process.exitCode = 1
})
