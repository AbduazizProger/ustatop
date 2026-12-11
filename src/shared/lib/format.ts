const group = (s: string) => s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

/** 55 622 512 */
export const money = (n: number) => group(String(Math.round(n)))
/** one decimal, comma separator: 155,4 */
export const quantity = (n: number) => group((Math.round(n * 10) / 10).toString().replace('.', ','))
export const millions = (n: number) => `${(n / 1e6).toFixed(1).replace('.', ',')} mln`
export const rating = (n: number) => String(n).replace('.', ',')
export const initials = (name: string) => name.trim().split(/\s+/).map((w) => w[0] ?? '').join('').slice(0, 2).toUpperCase()
/** 90 123 45 67 */
export const localPhone = (d: string) => [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' ')
export const fullPhone = (d: string) => `+998 ${d.slice(0, 2)} ${d.slice(2, 5)}-${d.slice(5, 7)}-${d.slice(7, 9)}`
export const digits = (s: string, max = Infinity) => s.replace(/\D/g, '').slice(0, max)
/** search normalisation: case and Uzbek apostrophes do not matter */
export const searchKey = (s: string) => s.toLowerCase().replace(/[‘’ʻʼ'`]/g, '').replace(/\s+/g, ' ').trim()
export const cx = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(' ')
/** Uzbek typography per brand guide: o‘ and g‘ use U+2018, ta’mir-style apostrophes use U+2019 */
export const uzType = (s: string) => s.replace(/([oOgG])'/g, '$1‘').replace(/(\p{L})'(\p{L})/gu, '$1’$2')
