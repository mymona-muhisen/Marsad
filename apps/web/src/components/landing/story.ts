/**
 * The landing page's scroll-driven film, told in stills instead of video.
 *
 * Eight scenes over the page's full scroll, each with **one or two moving
 * elements** — the constraint that keeps it feeling composed rather than busy.
 * Progress runs 0 at the top of the page to 1 at the bottom, published as the
 * `--scene-progress` custom property by `useScrollProgress`.
 *
 * Every layer derives its own opacity and transform from that one variable in
 * CSS, so scrolling costs a single `setProperty` per frame and the compositing
 * happens on the GPU. This replaced a scroll-scrubbed MP4: seeking a video on
 * every scroll frame is the expensive, stuttery way to do this, and stills are
 * cached, decode once, and behave on the low-end Android the design brief
 * targets.
 */

export const STORY_ASSETS = {
  road: '/story/road.png',
  carLeft: '/story/car-left.png',
  carRight: '/story/car-right.png',
  approach: '/story/approach.png',
  impact: '/story/impact.png',
  phone: '/story/phone.png',
  filming: '/story/filming.png',
  phoneCamera: '/story/phone-camera.png',
  phoneReport: '/story/phone-report.png',
  phoneLogo: '/story/phone-logo.png',
  logo: '/story/logo.png',
} as const

/**
 * A CSS expression for "how far through the band [from, to] are we", clamped
 * to 0–1. Unitless, so it multiplies straight into opacity and into lengths.
 */
export function ramp(from: number, to: number): string {
  const span = to - from

  return `clamp(0, calc((var(--scene-progress, 0) - ${from}) / ${span}), 1)`
}

/** Fades in over [inFrom,inTo] and back out over [outFrom,outTo]. */
export function window_(
  inFrom: number,
  inTo: number,
  outFrom: number,
  outTo: number,
): string {
  return `calc(${ramp(inFrom, inTo)} * (1 - ${ramp(outFrom, outTo)}))`
}

/** Fades in and then stays — for the last layer, which has nothing to hand to. */
export function fadeIn(from: number, to: number): string {
  return ramp(from, to)
}

/**
 * Scene boundaries, aligned to the content sections that scroll over them so
 * each beat lands under the copy that matches it: the collision under
 * "حادث بسيط، ومسار طويل", the phone rising as "خمس خطوات" begins, and the
 * logo being born under the closing call to action.
 */
export const SCENES = {
  /** 1 — the road alone. */
  road: { from: 0, to: 0.1 },
  /** 2 — a car from each side. */
  carsEnter: { from: 0.08, to: 0.22 },
  /** 3 — approach, a held beat, then a light impact. */
  approach: { from: 0.24, to: 0.32 },
  impact: { from: 0.33, to: 0.4 },
  /** 4 — quiet, then the phone rises. */
  phone: { from: 0.42, to: 0.52 },
  /** 5 — the camera; the accident moves inside the screen. */
  filming: { from: 0.54, to: 0.62 },
  screen: { from: 0.64, to: 0.7 },
  /** 6 — the screen morphs into the report. No cut. */
  report: { from: 0.72, to: 0.79 },
  /** 7 — received. */
  received: { from: 0.82, to: 0.87 },
  /** 8 — a circle, then the logo is born from the phone itself. */
  logo: { from: 0.9, to: 0.97 },
} as const
