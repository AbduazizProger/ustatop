export const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
export const som = (n: number) => `${fmt(n)} so‘m`
export const decimal = (n: number) => String(n).replace('.', ',')
export const digits = (s: string) => s.replace(/\D/g, '')
/** nine local digits → +998 90 111-22-33 */
export const fmtPhone = (d: string) => `+998 ${d.slice(0, 2)} ${d.slice(2, 5)}-${d.slice(5, 7)}-${d.slice(7, 9)}`
export const clock = () => new Date().toTimeString().slice(0, 5)
export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ')
