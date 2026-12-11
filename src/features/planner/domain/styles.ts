import type { FloorType, StyleId } from './types'

export interface Palette {
  wall: string
  accent: string
  floor: string
  floorType: FloorType
  wood: string
  fabric: string
  light: string
  dark: string
}

export const palettes: Record<StyleId, Palette> = {
  modern: { wall: '#E9E6E1', accent: '#3E4A5C', floor: '#B08B63', floorType: 'parquet', wood: '#8A6A4A', fabric: '#7C8794', light: '#F2F0EC', dark: '#2B2F36' },
  classic: { wall: '#EADFC8', accent: '#7A2E3A', floor: '#7B5233', floorType: 'parquet', wood: '#5A3A22', fabric: '#A68A64', light: '#F3EBDD', dark: '#2A1D14' },
  minimal: { wall: '#F4F4F2', accent: '#D4D4CE', floor: '#CFC8BC', floorType: 'laminate', wood: '#C9B79C', fabric: '#BDBDB8', light: '#FFFFFF', dark: '#3A3A3A' },
  scandi: { wall: '#F1F3F2', accent: '#9CB4AE', floor: '#D8BE96', floorType: 'laminate', wood: '#D9BE94', fabric: '#B7C4C0', light: '#FFFFFF', dark: '#44494D' },
  loft: { wall: '#C9C2B8', accent: '#B2502F', floor: '#8D8A85', floorType: 'concrete', wood: '#6B4A32', fabric: '#4A4F57', light: '#E7E2DA', dark: '#1F2226' },
}

export const floorColors: Record<FloorType, string[]> = {
  parquet: ['#B08B63', '#7B5233', '#C9A57A'],
  laminate: ['#D8BE96', '#CFC8BC', '#A98B6A'],
  tile: ['#D9DCDD', '#B9C0C4', '#E7DFD2'],
  concrete: ['#8D8A85', '#A9A6A0', '#6F6D69'],
}

export const wallSwatches = ['#E9E6E1', '#F4F4F2', '#EADFC8', '#D9E4DD', '#DCE3EC', '#F2DCD0', '#C9C2B8', '#3E4A5C']
export const itemSwatches = ['#7C8794', '#A68A64', '#3E4A5C', '#7A2E3A', '#4F7A66', '#C9A57A', '#E9E6E1', '#B2502F']
