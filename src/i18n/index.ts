/** Uzbek typography per brand guide: o‘ and g‘ use U+2018, ta’mir-style apostrophes use U+2019 */
export const tr = (s: string): string => s.replace(/([oOgG])'/g, '$1‘').replace(/(\p{L})'(\p{L})/gu, '$1’$2')
