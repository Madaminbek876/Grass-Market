import { createContext, useContext } from 'react'
import type { Product } from '../data/store'

export type CartItems = Record<string, number>
export type CartContextValue = {
  items: CartItems
  count: number
  total: number
  lines: { product: Product; quantity: number }[]
  notice: string
  add: (product: Product) => void
  remove: (slug: string) => void
  setQuantity: (slug: string, quantity: number) => void
  showNotice: (message: string) => void
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('CartProvider is missing')
  return context
}
