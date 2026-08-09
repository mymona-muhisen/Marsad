import { describe, expect, it } from 'vitest'

import { SCENES, STORY_ASSETS, fadeIn, ramp, window_ } from './story'

/**
 * The band maths is pure string generation — CSS evaluates it — so the value in
 * testing it is checking the shape and, more usefully, that the scene bands
 * form a coherent film: in order, inside 0–1, and with no silent gap where the
 * stage would hold an empty road for a screenful of scrolling.
 */
describe('ramp', () => {
  it('produces a clamped 0–1 expression over the band', () => {
    expect(ramp(0.2, 0.4)).toBe(
      'clamp(0, calc((var(--scene-progress, 0) - 0.2) / 0.2), 1)',
    )
  })

  it('reads the shared progress variable rather than its own state', () => {
    // One variable drives every layer; that is what keeps a scroll frame to a
    // single setProperty.
    expect(ramp(0, 1)).toContain('var(--scene-progress, 0)')
  })
})

describe('window_', () => {
  it('multiplies a fade-in by the inverse of a fade-out', () => {
    const expression = window_(0.1, 0.2, 0.3, 0.4)

    expect(expression.startsWith('calc(')).toBe(true)
    expect(expression).toContain('* (1 - ')
  })
})

describe('fadeIn', () => {
  it('has no exit, for the layer that ends the film', () => {
    expect(fadeIn(0.9, 1)).toBe(ramp(0.9, 1))
  })
})

describe('the scene bands', () => {
  const scenes = Object.entries(SCENES)

  it('run in order and stay inside the page', () => {
    scenes.forEach(([name, { from, to }]) => {
      expect(from, name).toBeGreaterThanOrEqual(0)
      expect(to, name).toBeLessThanOrEqual(1)
      expect(from, name).toBeLessThan(to)
    })
  })

  it('advances monotonically from the road to the logo', () => {
    const starts = scenes.map(([, band]) => band.from)

    expect(starts).toEqual([...starts].sort((a, b) => a - b))
    expect(scenes[0][0]).toBe('road')
    expect(scenes.at(-1)?.[0]).toBe('logo')
  })

  it('runs the collision as three frames of increasing damage', () => {
    // The bug this guards: an earlier cut converged both cars on the same
    // centre point so they overlapped with no impact, then faded in a wider
    // frame afterwards, which played as them springing back apart. Contact,
    // crumple and settle must stay in that order and never reverse.
    expect(SCENES.impact1.from).toBeLessThan(SCENES.impact2.from)
    expect(SCENES.impact2.from).toBeLessThan(SCENES.impactSettled.from)
    expect(SCENES.carsEnter.to).toBeLessThanOrEqual(SCENES.impact1.from)
  })

  it('leaves no gap wide enough to read as a dead stage', () => {
    // Anything past ~8% of the page with nothing entering would feel like the
    // film had stalled.
    for (let i = 1; i < scenes.length; i++) {
      const gap = scenes[i][1].from - scenes[i - 1][1].to

      expect(gap, `${scenes[i - 1][0]} → ${scenes[i][0]}`).toBeLessThan(0.08)
    }
  })

  it('opens at the very top and closes before the very bottom', () => {
    // The road must be there on load, and the logo must land before the footer
    // rather than only at the final pixel.
    expect(SCENES.road.from).toBe(0)
    expect(SCENES.logo.to).toBeLessThanOrEqual(0.97)
  })
})

describe('the asset registry', () => {
  it('covers every frame of the storyboard', () => {
    expect(Object.keys(STORY_ASSETS)).toHaveLength(12)
  })

  it('points at ASCII paths only', () => {
    // The originals have Arabic names with spaces; those are fragile in URLs,
    // so they were copied to /story with plain names.
    Object.values(STORY_ASSETS).forEach((src) => {
      expect(src).toMatch(/^\/story\/[a-z0-9-]+\.png$/)
    })
  })
})
