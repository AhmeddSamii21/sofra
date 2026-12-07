export const DELIVERY_FEE = 20

export const FREE_DELIVERY_THRESHOLD = 300

export interface PricingResult {
  subtotal: number
  discount: number
  discountedSubtotal: number
  deliveryFee: number
  total: number
}

export const calculatePricing = (subtotal: number, promoCode: string | null): PricingResult => {
  const discount = promoCode === 'SOFRA10' ? Math.round(subtotal * 0.1 * 100) / 100 : 0
  const discountedSubtotal = Math.round((subtotal - discount) * 100) / 100
  const deliveryFee =
    subtotal <= 0 || promoCode === 'FREEDEL' || discountedSubtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : DELIVERY_FEE
  const total = Math.round((discountedSubtotal + deliveryFee) * 100) / 100
  return { subtotal, discount, discountedSubtotal, deliveryFee, total }
}

export const applyPromoCode = (code: string): string | null => {
  const normalized = code.trim().toUpperCase()
  if (normalized === 'SOFRA10' || normalized === 'FREEDEL') {
    return normalized
  }
  return null
}
