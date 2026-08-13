import React, { createContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'ae_wishlist_v1'
const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setItems(JSON.parse(raw))
    } catch (e) {
      console.error(e)
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch (e) {
      console.error(e)
    }
  }, [items])

  const toggleWishlist = (product) => {
    setItems((prev) => (prev.find((p) => p.id === product.id) ? prev.filter((p) => p.id !== product.id) : [...prev, product]))
  }

  const isWishlisted = (id) => items.some((p) => p.id === id)

  return <WishlistContext.Provider value={{ items, toggleWishlist, isWishlisted }}>{children}</WishlistContext.Provider>
}

export default WishlistContext
