import { useEffect, type RefObject } from 'react'

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n)

/**
 * Publishes how far through `sceneRef` the page has scrolled as the
 * `--scene-progress` custom property (0 at its top, 1 at its bottom).
 *
 * Deliberately the only thing this does. Everything that animates with the
 * scroll reads that one variable in CSS, so a scroll frame costs a single
 * `setProperty` and never a React render — and the browser composites the rest.
 */
export function useScrollProgress(
  sceneRef: RefObject<HTMLElement | null>,
  { enabled = true }: { enabled?: boolean } = {},
) {
  useEffect(() => {
    const scene = sceneRef.current
    if (!scene) return

    // Reduced motion: hold the opening frame — the road alone, which is a calm
    // backdrop and the most legible thing to put text on. The film is entirely
    // scroll-driven, but parallax and scale are still motion someone asked not
    // to be shown.
    if (!enabled) {
      scene.style.setProperty('--scene-progress', '0')
      return
    }

    let frame = 0

    const publish = () => {
      const scrollable = scene.offsetHeight - window.innerHeight
      const progress =
        scrollable <= 0
          ? 0
          : clamp01(-scene.getBoundingClientRect().top / scrollable)

      scene.style.setProperty('--scene-progress', progress.toFixed(4))
    }

    // Coalesce to one write per animation frame: scroll fires far more often
    // than the screen refreshes.
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        publish()
      })
    }

    publish()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('orientationchange', onScroll)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('orientationchange', onScroll)
    }
  }, [sceneRef, enabled])
}
