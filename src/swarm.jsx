import { useLayoutEffect, useRef } from 'react'
import { X } from 'lucide-react'

const duration = 5200
const rebuildStart = 440
const rebuildEnd = 4220
const revealTime = 300
const crew = [
  ['Iris', '#ff6879'], ['Rowan', '#f9be68'], ['Sage', '#77d4a5'], ['Jules', '#91b5ff'],
  ['Noor', '#e7a5f9'], ['Kai', '#6bd8de'], ['Ari', '#ffa587'], ['Remy', '#c4d082'],
  ['Mira', '#f68bc8'], ['Quinn', '#b6a3ff'], ['Indie', '#86dadd'], ['Lou', '#ffc294'],
  ['Vale', '#f4888e'], ['Kit', '#9dd9af'],
]
const clamp = value => Math.max(0, Math.min(1, value))
const ease = value => value * value * (3 - 2 * value)

function makeLayout(width, height) {
  const compact = width < 600
  const columns = compact ? 4 : 8
  const rows = Math.max(4, Math.min(9, Math.round(height / 104)))
  const agents = crew.slice(0, compact ? 7 : crew.length).map(([name, color]) => ({ name, color, tasks: [] }))
  const cellWidth = width / columns
  const cellHeight = height / rows
  const tiles = []

  for (let row = 0; row < rows; row += 1) {
    for (let slot = 0; slot < columns; slot += 1) {
      const column = row % 2 ? columns - 1 - slot : slot
      const order = tiles.length
      const agent = agents[order % agents.length]
      const tile = {
        x: column * cellWidth,
        y: row * cellHeight,
        w: cellWidth,
        h: cellHeight,
        at: rebuildStart + order / (rows * columns - 1) * (rebuildEnd - rebuildStart),
        color: agent.color,
        reverse: row % 2 === 1,
      }
      tile.endX = tile.x + cellWidth * (tile.reverse ? 0.22 : 0.78)
      tile.endY = tile.y + cellHeight * 0.55
      agent.tasks.push(tile)
      tiles.push(tile)
    }
  }

  return { width, height, agents, tiles, cellWidth, cellHeight }
}

function cursorPosition(agent, index, elapsed, width, height) {
  const { tasks } = agent
  let fromX = index % 2 ? width + 12 : -12
  let fromY = height * (index + 1) / (crew.length + 1)
  let fromTime = 0

  for (const tile of tasks) {
    if (elapsed <= tile.at + revealTime) {
      const ratio = ease(clamp((elapsed - fromTime) / (tile.at + revealTime - fromTime)))
      return [fromX + (tile.endX - fromX) * ratio, fromY + (tile.endY - fromY) * ratio]
    }
    fromX = tile.endX
    fromY = tile.endY
    fromTime = tile.at + revealTime
  }

  const exit = ease(clamp((elapsed - fromTime) / Math.max(1, duration - fromTime)))
  const exitX = index % 2 ? width + 35 : -35
  return [fromX + (exitX - fromX) * exit, fromY + (height * 0.9 - fromY) * exit]
}

function drawCursor(ctx, agent, x, y, width, opacity) {
  const labelWidth = Math.ceil(ctx.measureText(agent.name).width) + 12
  const labelX = x + labelWidth + 18 < width ? x + 12 : x - labelWidth - 3
  ctx.globalAlpha = opacity
  ctx.fillStyle = agent.color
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
  ctx.fillRect(labelX, y + 14, labelWidth, 16)
  ctx.fillStyle = '#090909'
  ctx.fillText(agent.name, labelX + 6, y + 25.3)
}

function paint(ctx, layout, elapsed) {
  const { width, height, cellWidth, cellHeight, tiles, agents } = layout
  ctx.clearRect(0, 0, width, height)
  ctx.globalAlpha = 1
  ctx.fillStyle = '#0e0c0e'
  ctx.fillRect(0, 0, width, height)
  ctx.strokeStyle = '#34242b'
  ctx.lineWidth = 1
  ctx.beginPath()
  for (let x = cellWidth; x < width - 1; x += cellWidth) {
    ctx.moveTo(x, 0)
    ctx.lineTo(x, height)
  }
  for (let y = cellHeight; y < height - 1; y += cellHeight) {
    ctx.moveTo(0, y)
    ctx.lineTo(width, y)
  }
  ctx.stroke()

  ctx.globalCompositeOperation = 'destination-out'
  for (const tile of tiles) {
    const progress = ease(clamp((elapsed - tile.at) / revealTime))
    if (progress > 0) {
      const edge = tile.reverse ? tile.x + tile.w * (1 - progress) : tile.x
      ctx.fillRect(edge - 0.5, tile.y - 0.5, tile.w * progress + 1, tile.h + 1)
    }
  }
  ctx.globalCompositeOperation = 'source-over'

  for (const tile of tiles) {
    const age = elapsed - tile.at
    if (age < 0 || age > revealTime + 110) continue
    const progress = ease(clamp(age / revealTime))
    ctx.globalAlpha = 0.75 * (1 - clamp((age - revealTime) / 110))
    ctx.strokeStyle = tile.color
    ctx.strokeRect(tile.reverse ? tile.x + tile.w * (1 - progress) : tile.x, tile.y, tile.w * progress, tile.h)
  }

  ctx.font = '700 10px Manrope, system-ui, sans-serif'
  const opacity = clamp(elapsed / 240) * (1 - clamp((elapsed - rebuildEnd - 180) / 680))
  agents.forEach((agent, index) => {
    const [x, y] = cursorPosition(agent, index, elapsed, width, height)
    drawCursor(ctx, agent, x, y, width, opacity)
  })
  ctx.globalAlpha = 1
}

export default function SwarmIntro({ onFinish }) {
  const panelRef = useRef(null)
  const canvasRef = useRef(null)
  const progressRef = useRef(null)

  useLayoutEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      onFinish()
      return
    }

    let layout
    let frame
    let started
    const resize = () => {
      const { clientWidth: width, clientHeight: height } = canvas
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.max(1, Math.ceil(width * ratio))
      canvas.height = Math.max(1, Math.ceil(height * ratio))
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      layout = makeLayout(width, height)
    }
    const tick = now => {
      started ??= now
      const elapsed = now - started
      if (elapsed >= duration) {
        onFinish()
        return
      }
      paint(ctx, layout, elapsed)
      progressRef.current.style.transform = 'scaleX(' + clamp(elapsed / duration) + ')'
      frame = requestAnimationFrame(tick)
    }
    const onKeyDown = event => { if (event.key === 'Escape') onFinish() }
    const onFocus = event => { if (!panelRef.current.contains(event.target)) onFinish() }

    resize()
    paint(ctx, layout, 0)
    frame = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('focusin', onFocus)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('focusin', onFocus)
    }
  }, [onFinish])

  return <div className="swarm-intro" ref={panelRef} onWheel={onFinish} onPointerDown={event => {
    if (event.target === event.currentTarget) onFinish()
  }}>
    <canvas ref={canvasRef} aria-hidden="true" />
    <div className="swarm-progress" aria-hidden="true"><i ref={progressRef} /></div>
    <div className="swarm-controls">
      <span aria-hidden="true"><i />Building portfolio</span>
      <button type="button" onClick={onFinish}><X size={16} aria-hidden="true" /> Skip animation</button>
    </div>
  </div>
}
