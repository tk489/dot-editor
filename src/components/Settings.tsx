import type { GridSize } from '../types'
import { GRID_SIZES } from '../types'

interface SettingsProps {
  gridSize: GridSize
  onGridSizeChange: (s: GridSize) => void
  cellSize: number
  onCellSizeChange: (s: number) => void
}

const GRID_SIZE_OPTIONS: GridSize[] = ['16x16', '16x24', '32x32', '48x48']

export default function Settings({
  gridSize,
  onGridSizeChange,
  cellSize,
  onCellSizeChange,
}: SettingsProps) {
  const dims = GRID_SIZES[gridSize]

  return (
    <div className="flex flex-col gap-3">
      <div>
        <div className="text-xs text-zinc-400 uppercase tracking-wider mb-1.5">グリッドサイズ</div>
        <div className="flex flex-wrap gap-1">
          {GRID_SIZE_OPTIONS.map((s) => (
            <button
              key={s}
              onClick={() => onGridSizeChange(s)}
              className={`px-2 py-1 rounded text-xs font-mono transition-colors ${
                gridSize === s
                  ? 'bg-violet-600 text-white'
                  : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-1">
          <div className="text-xs text-zinc-400 uppercase tracking-wider">ズーム</div>
          <div className="text-xs font-mono text-zinc-300">{cellSize}px</div>
        </div>
        <input
          type="range"
          min={8}
          max={32}
          step={2}
          value={cellSize}
          onChange={(e) => onCellSizeChange(Number(e.target.value))}
          className="w-full accent-violet-500"
        />
        <div className="text-xs text-zinc-500 mt-1">
          {dims.cols}×{dims.rows} = {dims.cols * cellSize}×{dims.rows * cellSize}px
        </div>
      </div>
    </div>
  )
}
