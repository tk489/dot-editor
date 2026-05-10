import { useRef, useCallback, useEffect } from 'react'
import { CANVAS_BG } from '../types'

interface CanvasProps {
  pixels: string[]
  cols: number
  rows: number
  cellSize: number
  onPixelDraw: (idx: number) => void
  onPixelFill: (idx: number) => void
  tool: string
}

export default function Canvas({
  pixels,
  cols,
  rows,
  cellSize,
  onPixelDraw,
  onPixelFill,
  tool,
}: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isDrawing = useRef(false)
  const lastIdx = useRef(-1)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    const w = cols * cellSize
    const h = rows * cellSize
    canvas.width = w
    canvas.height = h

    ctx.fillStyle = CANVAS_BG
    ctx.fillRect(0, 0, w, h)

    for (let i = 0; i < pixels.length; i++) {
      const col = i % cols
      const row = Math.floor(i / cols)
      ctx.fillStyle = pixels[i]
      ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize)
    }

    ctx.strokeStyle = 'rgba(255,255,255,0.08)'
    ctx.lineWidth = 0.5
    for (let c = 0; c <= cols; c++) {
      ctx.beginPath()
      ctx.moveTo(c * cellSize, 0)
      ctx.lineTo(c * cellSize, h)
      ctx.stroke()
    }
    for (let r = 0; r <= rows; r++) {
      ctx.beginPath()
      ctx.moveTo(0, r * cellSize)
      ctx.lineTo(w, r * cellSize)
      ctx.stroke()
    }
  }, [pixels, cols, rows, cellSize])

  const getIdx = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const rect = canvasRef.current!.getBoundingClientRect()
      const scaleX = (cols * cellSize) / rect.width
      const scaleY = (rows * cellSize) / rect.height
      const x = (e.clientX - rect.left) * scaleX
      const y = (e.clientY - rect.top) * scaleY
      const col = Math.floor(x / cellSize)
      const row = Math.floor(y / cellSize)
      if (col < 0 || col >= cols || row < 0 || row >= rows) return -1
      return row * cols + col
    },
    [cols, rows, cellSize],
  )

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      e.preventDefault()
      const idx = getIdx(e)
      if (idx < 0) return
      if (tool === 'fill') {
        onPixelFill(idx)
        return
      }
      isDrawing.current = true
      lastIdx.current = idx
      onPixelDraw(idx)
    },
    [getIdx, tool, onPixelDraw, onPixelFill],
  )

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      if (!isDrawing.current) return
      const idx = getIdx(e)
      if (idx < 0 || idx === lastIdx.current) return
      lastIdx.current = idx
      onPixelDraw(idx)
    },
    [getIdx, onPixelDraw],
  )

  const handleMouseUp = useCallback(() => {
    isDrawing.current = false
    lastIdx.current = -1
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="block cursor-crosshair"
      style={{ imageRendering: 'pixelated', maxWidth: '100%', maxHeight: '100%' }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onContextMenu={(e) => e.preventDefault()}
    />
  )
}
