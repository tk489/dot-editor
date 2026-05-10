import type { Tool } from '../types'

interface ToolbarProps {
  tool: Tool
  onToolChange: (t: Tool) => void
  onUndo: () => void
  onRedo: () => void
  onClear: () => void
  onExportPng: () => void
  canUndo: boolean
  canRedo: boolean
}

const TOOLS: { id: Tool; label: string; icon: string }[] = [
  { id: 'pen', label: 'ペン', icon: '✏️' },
  { id: 'fill', label: '塗りつぶし', icon: '🪣' },
  { id: 'eraser', label: '消しゴム', icon: '⬜' },
]

export default function Toolbar({
  tool,
  onToolChange,
  onUndo,
  onRedo,
  onClear,
  onExportPng,
  canUndo,
  canRedo,
}: ToolbarProps) {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      <div className="flex gap-1">
        {TOOLS.map((t) => (
          <button
            key={t.id}
            onClick={() => onToolChange(t.id)}
            title={t.label}
            className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
              tool === t.id
                ? 'bg-violet-600 text-white'
                : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600'
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>
      <div className="flex gap-1 ml-2">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          title="元に戻す (Ctrl+Z)"
          className="px-3 py-1.5 rounded text-sm bg-zinc-700 text-zinc-300 hover:bg-zinc-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          ↩ 元に戻す
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          title="やり直す (Ctrl+Y)"
          className="px-3 py-1.5 rounded text-sm bg-zinc-700 text-zinc-300 hover:bg-zinc-600 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          ↪ やり直す
        </button>
        <button
          onClick={onClear}
          title="クリア"
          className="px-3 py-1.5 rounded text-sm bg-zinc-700 text-red-400 hover:bg-red-900/40 transition-colors"
        >
          🗑 クリア
        </button>
        <button
          onClick={onExportPng}
          title="PNG書き出し (4倍スケール)"
          className="px-3 py-1.5 rounded text-sm bg-zinc-700 text-emerald-400 hover:bg-emerald-900/40 transition-colors"
        >
          ⬇ PNG保存
        </button>
      </div>
    </div>
  )
}
