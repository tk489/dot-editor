export type GridSize = '16x16' | '16x24' | '32x32' | '48x48'
export type Tool = 'pen' | 'fill' | 'eraser'

export interface GridDimensions {
  cols: number
  rows: number
}

export const GRID_SIZES: Record<GridSize, GridDimensions> = {
  '16x16': { cols: 16, rows: 16 },
  '16x24': { cols: 16, rows: 24 },
  '32x32': { cols: 32, rows: 32 },
  '48x48': { cols: 48, rows: 48 },
}

export const PALETTE: string[] = [
  '#000000', '#ffffff', '#888888', '#444444',
  '#ff0000', '#ff6600', '#ffcc00', '#00cc00',
  '#0066ff', '#00ccff', '#cc00ff', '#ff66cc',
  '#003399', '#006633', '#993300', '#660066',
  '#1a1aff', '#33cccc', '#ffaa00', '#ff3366',
  '#5c3d11', '#c8860a', '#e8c96c', '#f5e6c0',
  '#0a3d6b', '#1a7fbf', '#5bc8f5', '#c0e8f5',
]

export const MAX_UNDO = 30
export const CANVAS_BG = '#111111'
