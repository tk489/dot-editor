import { useRef } from 'react'
import { PALETTE } from '../types'

interface PaletteProps {
  color: string
  onColorChange: (c: string) => void
}

export default function Palette({ color, onColorChange }: PaletteProps) {
  const pickerRef = useRef<HTMLInputElement>(null)

  return (
    <div className="flex flex-col gap-2">
      <div className="text-xs text-zinc-400 uppercase tracking-wider">カラー</div>
      <div className="grid grid-cols-4 gap-1">
        {PALETTE.map((c) => (
          <button
            key={c}
            onClick={() => onColorChange(c)}
            title={c}
            style={{ backgroundColor: c }}
            className={`w-7 h-7 rounded transition-transform hover:scale-110 ${
              color === c ? 'ring-2 ring-white ring-offset-1 ring-offset-zinc-900 scale-110' : ''
            }`}
          />
        ))}
      </div>
      <div className="flex items-center gap-2 mt-1">
        <button
          onClick={() => pickerRef.current?.click()}
          title="カスタムカラー"
          style={{ backgroundColor: !PALETTE.includes(color) ? color : '#fff' }}
          className={`w-7 h-7 rounded border-2 transition-transform hover:scale-110 ${
            !PALETTE.includes(color) ? 'border-white scale-110' : 'border-zinc-500'
          }`}
        />
        <input
          ref={pickerRef}
          type="color"
          value={color}
          onChange={(e) => onColorChange(e.target.value)}
          className="sr-only"
        />
        <span className="text-xs text-zinc-400">カスタム</span>
        <span className="text-xs font-mono text-zinc-300 ml-auto">{color}</span>
      </div>
      <div className="flex items-center gap-2 mt-1">
        <div
          className="w-7 h-7 rounded border border-zinc-600"
          style={{ backgroundColor: color }}
        />
        <span className="text-xs text-zinc-400">現在の色</span>
      </div>
    </div>
  )
}
