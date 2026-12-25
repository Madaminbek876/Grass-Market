import { useEffect, useState, type ReactNode } from 'react'
import { products, type Product } from '../data/store'
import { CartContext, type CartItems } from './cartStore'

function readSavedCart(): CartItems {
  try {
    const saved = JSON.parse(localStorage.getItem('grass-cart') || '{}') as CartItems
    return Object.fromEntries(Object.entries(saved).filter(([slug, quantity]) => products.some((product) => product.slug === slug) && Number.isInteger(quantity) && quantity > 0))
  } catch {
    return {}
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItems>(readSavedCart)
  const [notice, setNotice] = useState('')
  const lines = products.flatMap((product) => items[product.slug] ? [{ product, quantity: items[product.slug] }] : [])
  const count = lines.reduce((sum, line) => sum + line.quantity, 0)
  const total = lines.reduce((sum, line) => sum + Number(line.product.price.replace(/\D/g, '')) * line.quantity, 0)

  useEffect(() => { localStorage.setItem('grass-cart', JSON.stringify(items)) }, [items])

  const showNotice = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2400)
  }
  const add = (product: Product) => {
    setItems((current) => ({ ...current, [product.slug]: (current[product.slug] || 0) + 1 }))
    showNotice(`«${product.name}» добавлен в корзину`)
  }
  const remove = (slug: string) => setItems((current) => {
    const next = { ...current }
    delete next[slug]
    return next
  })
  const setQuantity = (slug: string, quantity: number) => setItems((current) => {
    const next = { ...current }
    if (quantity > 0) next[slug] = quantity
    else delete next[slug]
    return next
  })

  return <CartContext.Provider value={{ items, count, total, lines, notice, add, remove, setQuantity, showNotice }}>{children}</CartContext.Provider>
}

