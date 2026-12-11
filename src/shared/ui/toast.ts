import { create } from 'zustand'

interface ToastState { message: string; visible: boolean }
export const useToast = create<ToastState>(() => ({ message: '', visible: false }))

let timer: number | undefined
export function toast(message: string) {
  window.clearTimeout(timer)
  useToast.setState({ message, visible: true })
  timer = window.setTimeout(() => useToast.setState({ visible: false }), 2400)
}
