export const MARKUP = 0.08
/** price the buyer sees: platform markup on top, rounded to 50 so‘m */
export const buyerPrice = (price: number) => Math.round((price * (1 + MARKUP)) / 50) * 50

export const LOW_STOCK = 20
