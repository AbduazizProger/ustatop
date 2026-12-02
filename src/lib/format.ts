import { tr } from '../i18n'

export const som = (n: number) => new Intl.NumberFormat('uz-UZ').format(Math.round(n)).replace(/,/g, ' ') + ' ' + tr("so'm")
export const num = (n: number, d = 1) => n.toFixed(d).replace(/\.0+$/, '').replace('.', ',')
export const initials = (name: string) => name.split(' ').map((p) => p[0]).slice(0, 2).join('')
