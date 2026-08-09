import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { renderWithProviders } from '@/test/utils'
import { routes } from '@/components/landing/content'
import { STORY_ASSETS } from '@/components/landing/story'
import ar from '@/i18n/locales/ar.json'
import App from './App'

describe('landing route', () => {
  it('renders the hero headline in Arabic', () => {
    renderWithProviders(<App />, { route: '/' })

    expect(
      screen.getByRole('heading', { level: 1, name: /من مكان الحادث/ }),
    ).toBeInTheDocument()
  })

  it('mounts every frame of the scroll-driven film', () => {
    const { container } = renderWithProviders(<App />, { route: '/' })

    // All eleven stills are in the DOM from the start and cross-fade on
    // scroll — nothing is swapped in later, so nothing can pop in unloaded.
    Object.values(STORY_ASSETS).forEach((src) => {
      expect(container.querySelector(`img[src="${src}"]`)).toBeInTheDocument()
    })
  })

  it('drives the film from scroll alone, with no video and no autoplay', () => {
    const { container } = renderWithProviders(<App />, { route: '/' })

    expect(container.querySelector('video')).toBeNull()
    // The stage is decorative: the story is told again in the section copy.
    expect(
      container.querySelector('[aria-hidden="true"] img[src="/story/road.png"]'),
    ).toBeInTheDocument()
  })

  it('points every report call-to-action at the reporting route', () => {
    renderWithProviders(<App />, { route: '/' })
    const ctas = screen.getAllByRole('link', {
      name: ar.landing.hero.primaryCta,
    })

    expect(ctas.length).toBeGreaterThan(0)
    ctas.forEach((cta) => expect(cta).toHaveAttribute('href', routes.report))
  })

  it('renders every step from the lang file', () => {
    renderWithProviders(<App />, { route: '/' })

    ar.landing.steps.items.forEach((step) => {
      expect(
        screen.getByRole('heading', { level: 3, name: step.title }),
      ).toBeInTheDocument()
    })
  })

  it('serves an unknown path as not found', () => {
    renderWithProviders(<App />, { route: '/no-such-page' })

    expect(
      screen.getByRole('heading', { name: ar.common.notFoundTitle }),
    ).toBeInTheDocument()
  })
})
