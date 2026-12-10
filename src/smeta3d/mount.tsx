import { createElement, lazy, Suspense } from 'react'
import { createRoot, type Root } from 'react-dom/client'

// three.js is heavy: load it only when the 3D smeta tab is opened
const Smeta3D = lazy(() => import('./Smeta3D'))

let root: Root | null = null
let el: HTMLElement | null = null

/** the app re-renders pages by replacing innerHTML, so (re)attach React to the fresh node */
export function mountSmeta3d(next: HTMLElement | null) {
  if (next === el) return
  root?.unmount()
  el = next
  root = next ? createRoot(next) : null
  root?.render(createElement(Suspense, { fallback: createElement('div', { className: 'empty' }, '3D smeta yuklanmoqda…') }, createElement(Smeta3D)))
}
