import { useEffect } from 'react'

// Original Swarm Rebuild engine by DhvanilPatel, pinned to the revision used in the brief.
const source = 'https://cdn.jsdelivr.net/gh/DhvanilPatel/swarm-cursors@18fd2614ebea68e64f05a8d269d27de022d50cc9/swarm-rebuild/swarm.js'
const integrity = 'sha384-l2rZFWLbpVWfE3QBsR7YelQlHHr2F82uMZC3qxVRlrOFF5MlMz1RjpIkeC7xPS3y'

export default function SwarmBuild({ onFinish }) {
  useEffect(() => {
    if (window.__swarmRebuild) {
      onFinish()
      return
    }

    const script = document.createElement('script')
    script.src = source
    script.integrity = integrity
    script.crossOrigin = 'anonymous'
    script.referrerPolicy = 'no-referrer'

    let engine
    let disposed = false
    let poll
    let releaseTimer
    const loadTimer = window.setTimeout(onFinish, 7000)
    const stop = reveal => {
      engine?.stop(reveal)
      onFinish()
    }

    script.onload = () => {
      clearTimeout(loadTimer)
      engine = window.__swarmRebuild
      if (disposed) {
        engine?.stop(false)
        if (window.__swarmRebuild === engine) delete window.__swarmRebuild
        return
      }
      const app = engine?.app
      if (!app?.view?.root) {
        stop(false)
        return
      }

      // The page is already laid out with its own motion paused, so capture needs
      // no scroll sweep. Leave Tour off and let the engine's viewport frontier
      // unlock deeper layers only as visitors reach them.
      app.scan = async () => {}
      app.sfx?.setOn(false)

      const root = app.view.root
      const close = root.querySelector('[data-a="close"]')
      if (close) {
        close.textContent = 'Skip animation'
        close.setAttribute('aria-label', 'Skip animation')
      }
      const style = document.createElement('style')
      style.textContent = `
        .hud { max-width: calc(100vw - 20px); }
        .hud [data-a]:not([data-a="close"]) { display: none !important; }
        .hud [data-a="close"] { width: auto; min-height: 44px; padding: 0 8px; white-space: nowrap; }
        @media (max-width: 480px) {
          .hud { gap: 4px; }
          .hud .dots, .hud .prog { display: none; }
          .hud .status { white-space: normal; }
        }
      `
      root.append(style)

      const readyDeadline = performance.now() + 7500
      poll = window.setInterval(() => {
        if (!engine.app || (!app.engine.ready && performance.now() > readyDeadline)) {
          stop(false)
        } else if (app.complete && releaseTimer === undefined) {
          releaseTimer = window.setTimeout(() => stop(true), 900)
        }
      }, 120)
    }

    script.onerror = onFinish
    const leaveForFocus = event => {
      if (document.getElementById('root')?.contains(event.target) && event.target.matches(':focus-visible')) stop(false)
    }
    const leaveOnEscape = event => {
      if (event.key === 'Escape' && !engine?.app) stop(false)
    }
    document.addEventListener('focusin', leaveForFocus)
    window.addEventListener('keydown', leaveOnEscape)
    document.head.append(script)

    return () => {
      disposed = true
      clearTimeout(loadTimer)
      clearInterval(poll)
      clearTimeout(releaseTimer)
      document.removeEventListener('focusin', leaveForFocus)
      window.removeEventListener('keydown', leaveOnEscape)
      script.remove()
      engine?.stop(false)
      if (engine && window.__swarmRebuild === engine) delete window.__swarmRebuild
    }
  }, [onFinish])

  return null
}
