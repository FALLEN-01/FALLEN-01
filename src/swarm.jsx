import { useLayoutEffect, useRef } from 'react'
import { X } from 'lucide-react'

const crew = [
  ['Iris', '#ff6879'], ['Rowan', '#f9be68'], ['Sage', '#77d4a5'], ['Jules', '#91b5ff'],
  ['Noor', '#e7a5f9'], ['Kai', '#6bd8de'], ['Ari', '#ffa587'], ['Remy', '#c4d082'],
]
const stagger = 76
const rowHeight = 86

function drawCursor(ctx, name, color, x, y) {
  const labelWidth = Math.ceil(ctx.measureText(name).width) + 12
  ctx.fillStyle = color
  ctx.strokeStyle = '#090909'
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(x, y)
  ctx.lineTo(x + 3, y + 16)
  ctx.lineTo(x + 7, y + 11)
  ctx.lineTo(x + 15, y + 10)
  ctx.closePath()
  ctx.fill()
  ctx.stroke()
  ctx.fillRect(x + 12, y + 14, labelWidth, 16)
  ctx.fillStyle = '#090909'
  ctx.fillText(name, x + 18, y + 25)
}

function drawSection(ctx, bounds, built, width, height, now, sectionIndex) {
  const top = Math.max(0, bounds.top)
  const bottom = Math.min(height, bounds.bottom)
  const left = Math.max(0, bounds.left)
  const right = Math.min(width, bounds.right)
  const columns = width < 600 ? 4 : 8
  const columnWidth = (right - left) / columns
  if (bottom <= top || columnWidth <= 0) return false

  const cursors = []
  ctx.save()
  ctx.beginPath()
  ctx.rect(left, top, right - left, bottom - top)
  ctx.clip()
  ctx.font = '700 10px Manrope, system-ui, sans-serif'

  for (let column = 0; column < columns; column++) {
    const [name, color] = crew[(column + sectionIndex * 3) % crew.length]
    const lag = stagger * ((column * 3 + sectionIndex) % columns) / (columns - 1)
    const edge = Math.max(bounds.top + Math.max(0, built - lag), top)
    if (edge >= bottom) continue

    const x = left + column * columnWidth
    ctx.fillStyle = '#0e0c0e'
    ctx.fillRect(x, edge, Math.ceil(columnWidth) + 1, bottom - edge)
    ctx.strokeStyle = '#34242b'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(x + 0.5, edge)
    ctx.lineTo(x + 0.5, bottom)
    for (let y = bounds.top + Math.ceil((edge - bounds.top) / rowHeight) * rowHeight; y < bottom; y += rowHeight) {
      ctx.moveTo(x, y + 0.5)
      ctx.lineTo(x + columnWidth, y + 0.5)
    }
    ctx.stroke()
    ctx.strokeStyle = color
    ctx.beginPath()
    ctx.moveTo(x, edge + 0.5)
    ctx.lineTo(x + columnWidth, edge + 0.5)
    ctx.stroke()

    if (edge > top + 1 && bottom - top > 36) {
      const drift = Math.sin(now / 115 + column * 1.43) * columnWidth * 0.2
      const cursorX = Math.min(right - 63, x + columnWidth * 0.39 + drift)
      cursors.push([name, color, Math.max(left + 2, cursorX), Math.min(bottom - 20, edge - 14)])
    }
  }

  ctx.globalAlpha = 0.9
  for (const cursor of cursors) drawCursor(ctx, ...cursor)
  ctx.restore()
  return true
}

export default function SwarmBuild({ contentRef, onFinish }) {
  const canvasRef = useRef(null)
  const controlsRef = useRef(null)

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const controls = controlsRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const sections = Array.from(contentRef.current.children)
      .filter(node => node.matches('section, .brand-section'))
      .map(node => ({ node, built: 0 }))
    let frame
    let lastTime
    let width
    let height
    let building = false

    const queue = () => { frame ??= requestAnimationFrame(paint) }

    function paint(now) {
      frame = undefined
      const milliseconds = lastTime === undefined ? 16 : Math.min(40, now - lastTime)
      lastTime = now
      ctx.clearRect(0, 0, width, height)

      building = false
      sections.forEach((section, index) => {
        const bounds = section.node.getBoundingClientRect()
        if (bounds.height === 0 || bounds.top >= height) return
        if (bounds.bottom <= 0) {
          section.built = Math.max(section.built, bounds.height + stagger)
          return
        }

        const enteringEdge = Math.max(0, -bounds.top)
        const target = Math.min(bounds.height, height - bounds.top) + stagger
        section.built = Math.max(section.built, enteringEdge)
        const remaining = target - section.built
        if (remaining > 0) {
          const pixelsPerSecond = Math.max(260, remaining * 1.45)
          section.built += Math.min(remaining, pixelsPerSecond * milliseconds / 1000)
          if (section.built < target) building = drawSection(ctx, bounds, section.built, width, height, now, index) || building
        }
      })

      controls.hidden = !building && !controls.contains(document.activeElement)
      if (building) queue()
      else lastTime = undefined
    }

    const resize = () => {
      const nextWidth = canvas.clientWidth
      const nextHeight = canvas.clientHeight
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      if (nextWidth !== width || nextHeight !== height) {
        width = nextWidth
        height = nextHeight
        canvas.width = Math.max(1, Math.ceil(width * ratio))
        canvas.height = Math.max(1, Math.ceil(height * ratio))
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      }
      queue()
    }

    const revealFocus = event => {
      const focused = sections.find(section => section.node.contains(event.target))
      if (focused) {
        const bounds = focused.node.getBoundingClientRect()
        focused.built = Math.max(focused.built, Math.min(bounds.height, height - bounds.top) + stagger)
      }
      queue()
    }
    const onKeyDown = event => {
      if (event.key === 'Escape' && building && !document.querySelector('dialog[open]')) onFinish()
    }

    const observer = new ResizeObserver(queue)
    for (const section of sections) observer.observe(section.node)
    resize()
    cancelAnimationFrame(frame)
    paint(performance.now())
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', revealFocus)
    document.addEventListener('focusout', queue)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', revealFocus)
      document.removeEventListener('focusout', queue)
    }
  }, [contentRef, onFinish])

  return <div className="swarm-build">
    <canvas ref={canvasRef} aria-hidden="true" />
    <div className="swarm-controls" ref={controlsRef} hidden>
      <span aria-hidden="true"><i />Building portfolio</span>
      <button type="button" onClick={onFinish}><X size={16} aria-hidden="true" /> Skip animation</button>
    </div>
  </div>
}
