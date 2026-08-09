import type { CSSProperties } from 'react'

import { SCENES, STORY_ASSETS, fadeIn, ramp, window_ } from './story'

/**
 * A layer of the film. `object-contain` everywhere: these are stills at modest
 * resolution, so they are staged as objects on the road rather than stretched
 * full-bleed, which would show every soft edge.
 */
function Layer({
  src,
  opacity,
  transform,
  className = '',
}: {
  src: string
  opacity: string
  transform?: string
  className?: string
}) {
  return (
    <img
      src={src}
      alt=""
      // Every frame is needed within the first screenful of scrolling, so
      // lazy-loading them would just show gaps.
      decoding="async"
      className={`absolute inset-0 m-auto h-auto max-h-[62svh] w-auto max-w-[86vw] object-contain will-change-[opacity,transform] ${className}`}
      style={{ opacity, transform } as CSSProperties}
    />
  )
}

/**
 * The pinned stage. Sticks for the whole length of the landing page while the
 * scroll advances the film, so the page reads as one continuous shot.
 *
 * Scene order (see `story.ts` for the bands):
 *  1. the road alone          5. the camera, accident inside the screen
 *  2. a car from each side    6. the screen morphs into a report
 *  3. contact, crumple, settle  7. received
 *  4. quiet, the phone rises  8. a circle, and the logo born from the phone
 */
export function ScrollStoryStage() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 z-0 h-svh overflow-hidden bg-[#04101b]"
    >
      {/* 1 — the road. Always present, easing forward the whole way down so the
          stage is never completely still. */}
      <img
        src={STORY_ASSETS.road}
        alt=""
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
        style={{
          transform: `scale(calc(1.14 - ${ramp(0, 1)} * 0.14)) translateZ(0)`,
        }}
      />

      {/* 2 — one car from each side. They stop **short of one another**: the
          gap they hold is the approach, and the held beat before contact.
          Converging both to the centre is what made them pass through each
          other, so each stops a fifth of the viewport off-centre. */}
      <Layer
        src={STORY_ASSETS.carLeft}
        opacity={window_(0.06, 0.16, 0.25, 0.29)}
        transform={`translateX(calc(-20vw - 40vw * (1 - ${ramp(0.06, 0.21)})))`}
        className="max-h-[30svh]"
      />
      <Layer
        src={STORY_ASSETS.carRight}
        opacity={window_(0.06, 0.16, 0.25, 0.29)}
        transform={`translateX(calc(20vw + 40vw * (1 - ${ramp(0.06, 0.21)})))`}
        className="max-h-[30svh]"
      />

      {/* 3 — the impact, as three frames that share one framing so the
          cross-fades read as one continuous event. The only shot change is
          into this sequence, and a deliberate scale-in marks it as the camera
          moving closer rather than the cars jumping. */}
      <Layer
        src={STORY_ASSETS.impact1}
        opacity={window_(SCENES.impact1.from, SCENES.impact1.to, 0.33, 0.36)}
        transform={`scale(calc(0.96 + ${ramp(0.26, 0.33)} * 0.04))`}
        className="max-h-[34svh]"
      />
      <Layer
        src={STORY_ASSETS.impact2}
        opacity={window_(SCENES.impact2.from, SCENES.impact2.to, 0.39, 0.42)}
        // The shudder: one small kick at contact, driven by scroll position
        // rather than a keyframe loop, so it happens once where the scroll
        // puts it and never repeats.
        transform={`translateX(calc(-5px * (1 - ${ramp(0.33, 0.4)})))`}
        className="max-h-[34svh]"
      />
      <Layer
        src={STORY_ASSETS.impactSettled}
        opacity={window_(SCENES.impactSettled.from, SCENES.impactSettled.to, 0.58, 0.66)}
        transform={`scale(calc(1.01 - ${ramp(0.39, 0.5)} * 0.01))`}
        className="max-h-[34svh]"
      />

      {/* Light smoke, not an explosion. A soft blob is more honest than a
          particle system we have no asset for. */}
      <div
        className="absolute left-1/2 top-1/2 size-[42svh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(226,232,240,0.13),transparent_65%)] blur-2xl"
        style={{ opacity: window_(0.34, 0.4, 0.5, 0.58) }}
      />

      {/* 4 — the phone rises from below. The one moving element here; the crash
          behind it is already still. */}
      <Layer
        src={STORY_ASSETS.phone}
        opacity={window_(SCENES.phone.from, SCENES.phone.to, 0.58, 0.63)}
        transform={`translateY(calc(52svh * (1 - ${ramp(0.46, 0.57)})))`}
        className="max-h-[56svh]"
      />

      {/* 5a — filming: the phone held up in front of the crash, glass in the
          air. Cross-fades from the empty phone at the same scale, so it reads
          as the screen waking rather than a cut. */}
      <Layer
        src={STORY_ASSETS.filming}
        opacity={window_(SCENES.filming.from, SCENES.filming.to, 0.65, 0.7)}
        className="max-h-[60svh]"
      />

      {/* 5b — push in: now only the screen, with the accident inside it. */}
      <Layer
        src={STORY_ASSETS.phoneCamera}
        opacity={window_(SCENES.screen.from, SCENES.screen.to, 0.74, 0.79)}
        transform={`scale(calc(0.94 + ${ramp(0.64, 0.76)} * 0.1))`}
        className="max-h-[62svh]"
      />

      {/* 6 — the morph. Same phone, same size, same position: a cross-dissolve
          between two frames that already align is what makes it read as the
          camera view *becoming* the report, with no cut. */}
      <Layer
        src={STORY_ASSETS.phoneReport}
        opacity={window_(SCENES.report.from, SCENES.report.to, 0.88, 0.92)}
        transform={`scale(calc(1.04 - ${ramp(0.72, 0.82)} * 0.04))`}
        className="max-h-[62svh]"
      />

      {/* 7 — received. Drawn rather than an asset: an SVG tick stays crisp at
          any size and takes its colour from the brand tokens. */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ opacity: window_(SCENES.received.from, SCENES.received.to, 0.9, 0.93) }}
      >
        <svg
          viewBox="0 0 120 120"
          className="size-[18svh] drop-shadow-[0_0_30px_rgba(52,199,173,0.35)]"
        >
          <circle
            cx="60"
            cy="60"
            r="52"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-accent"
            // Draws itself on as the band advances.
            strokeDasharray="327"
            strokeDashoffset={`calc(327 * (1 - ${ramp(0.82, 0.87)}))`}
            transform="rotate(-90 60 60)"
          />
          <path
            d="M38 62 L53 77 L83 45"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-accent"
            strokeDasharray="70"
            strokeDashoffset={`calc(70 * (1 - ${ramp(0.845, 0.88)}))`}
          />
        </svg>
      </div>

      {/* 8a — the circle they asked for: it expands out of the phone's centre
          and becomes the ground the logo stands on. */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/25 bg-accent/6"
        style={{
          opacity: window_(0.88, 0.92, 0.985, 1),
          width: `calc(8svh + 54svh * ${ramp(0.88, 0.96)})`,
          height: `calc(8svh + 54svh * ${ramp(0.88, 0.96)})`,
        }}
      />

      {/* 8b — the phone wearing the logo: the bridge frame that makes the last
          beat a transformation instead of a swap. */}
      <Layer
        src={STORY_ASSETS.phoneLogo}
        opacity={window_(0.9, 0.94, 0.955, 0.98)}
        className="max-h-[58svh]"
      />

      {/* 8c — and the logo steps out of it, growing past the phone's frame. */}
      <Layer
        src={STORY_ASSETS.logo}
        opacity={fadeIn(SCENES.logo.from + 0.055, SCENES.logo.to)}
        transform={`scale(calc(0.55 + ${ramp(0.95, 1)} * 0.45))`}
        className="max-h-[26svh]"
      />

      {/* Scrims. Lighter than the video stage's were: the later scenes are the
          payoff, and a heavy veil at the bottom of the page would bury them. */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#04101b]/55 via-transparent to-[#04101b]/60" />
      <div
        className="absolute inset-0 bg-[#04101b]"
        style={{ opacity: `calc(0.02 + ${ramp(0, 1)} * 0.08)` }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(4,16,27,0.45)_100%)]" />
    </div>
  )
}
