import { useState, useCallback, useEffect } from 'react'
import type { GridSize, Tool } from './types'
import { GRID_SIZES, CANVAS_BG, MAX_UNDO } from './types'
import Canvas from './components/Canvas'
import Toolbar from './components/Toolbar'
import Palette from './components/Palette'
import Settings from './components/Settings'
import { floodFill } from './utils/floodFill'

function makeBlankPixels(cols: number, rows: number): string[] {
  return Array(cols * rows).fill(CANVAS_BG)
}

export default function App() {
  const [gridSize, setGridSize] = useState<GridSize>('16x16')
  const [cellSize, setCellSize] = useState(16)
  const [tool, setTool] = useState<Tool>('pen')
  const [color, setColor] = useState('#ff0000')

  const dims = GRID_SIZES[gridSize]

  const [history, setHistory] = useState<string[][]>(() => [
    makeBlankPixels(dims.cols, dims.rows),
  ])
  const [historyIdx, setHistoryIdx] = useState(0)

  const pixels = history[historyIdx]

  const pushHistory = useCallback(
    (next: string[]) => {
      setHistory((prev) => {
        const trimmed = prev.slice(0, historyIdx + 1)
        const updated = [...trimmed, next]
        if (updated.length > MAX_UNDO + 1) updated.shift()
        return updated
      })
      setHistoryIdx((i) => Math.min(i + 1, MAX_UNDO))
    },
    [historyIdx],
  )

  const handleGridSizeChange = useCallback((s: GridSize) => {
    setGridSize(s)
    const d = GRID_SIZES[s]
    const blank = makeBlankPixels(d.cols, d.rows)
    setHistory([blank])
    setHistoryIdx(0)
  }, [])

  const handlePixelDraw = useCallback(
    (idx: number) => {
      const drawColor = tool === 'eraser' ? CANVAS_BG : color
      if (pixels[idx] === drawColor) return
      const next = [...pixels]
      next[idx] = drawColor
      pushHistory(next)
    },
    [pixels, tool, color, pushHistory],
  )

  const handlePixelFill = useCallback(
    (idx: number) => {
      const fillColor = tool === 'eraser' ? CANVAS_BG : color
      const next = floodFill(pixels, dims.cols, dims.rows, idx, fillColor)
      if (next === pixels) return
      pushHistory(next)
    },
    [pixels, dims, tool, color, pushHistory],
  )

  const handleUndo = useCallback(() => {
    setHistoryIdx((i) => Math.max(0, i - 1))
  }, [])

  const handleRedo = useCallback(() => {
    setHistoryIdx((i) => Math.min(history.length - 1, i + 1))
  }, [history.length])

  const handleClear = useCallback(() => {
    const blank = makeBlankPixels(dims.cols, dims.rows)
    pushHistory(blank)
  }, [dims, pushHistory])

  const handleExportPng = useCallback(() => {
    const scale = 4
    const offscreen = document.createElement('canvas')
    offscreen.width = dims.cols * scale
    offscreen.height = dims.rows * scale
    const ctx = offscreen.getContext('2d')!
    ctx.fillStyle = CANVAS_BG
    ctx.fillRect(0, 0, offscreen.width, offscreen.height)
    for (let i = 0; i < pixels.length; i++) {
      const col = i % dims.cols
      const row = Math.floor(i / dims.cols)
      ctx.fillStyle = pixels[i]
      ctx.fillRect(col * scale, row * scale, scale, scale)
    }
    const a = document.createElement('a')
    a.href = offscreen.toDataURL('image/png')
    a.download = 'dotpicture.png'
    a.click()
  }, [pixels, dims])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault()
        handleUndo()
      }
      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === 'y' || (e.shiftKey && e.key === 'z'))
      ) {
        e.preventDefault()
        handleRedo()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleUndo, handleRedo])

  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 flex flex-col">
      <header className="bg-zinc-950 border-b border-zinc-800 px-4 py-2 flex items-center gap-3">
        <span className="text-lg font-bold tracking-tight text-violet-400">🎨 Dot Editor</span>
        <span className="text-xs text-zinc-500">ドット絵エディタ</span>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* サイドバー */}
        <aside className="w-52 bg-zinc-950 border-r border-zinc-800 p-3 flex flex-col gap-4 overflow-y-auto shrink-0">
          <Settings
            gridSize={gridSize}
            onGridSizeChange={handleGridSizeChange}
            cellSize={cellSize}
            onCellSizeChange={setCellSize}
          />
          <hr className="border-zinc-800" />
          <Palette color={color} onColorChange={setColor} />
        </aside>

        {/* メインエリア */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="bg-zinc-900 border-b border-zinc-800 px-3 py-2">
            <Toolbar
              tool={tool}
              onToolChange={setTool}
              onUndo={handleUndo}
              onRedo={handleRedo}
              onClear={handleClear}
              onExportPng={handleExportPng}
              canUndo={historyIdx > 0}
              canRedo={historyIdx < history.length - 1}
            />
          </div>
          <div className="flex-1 overflow-auto p-4 flex items-start justify-center">
            <div
              className="border border-zinc-700 shadow-lg shadow-black/50"
              style={{ display: 'inline-block' }}
            >
              <Canvas
                pixels={pixels}
                cols={dims.cols}
                rows={dims.rows}
                cellSize={cellSize}
                onPixelDraw={handlePixelDraw}
                onPixelFill={handlePixelFill}
                tool={tool}
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
