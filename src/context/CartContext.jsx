import React, { createContext, useReducer, useEffect } from 'react'

const STORAGE_KEY = 'ae_cart_v1'

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return action.payload || []
    case 'ADD': {
      const item = action.payload
      const existing = state.find((i) => i.id === item.id)
      if (existing) {
        return state.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i))
      }
      return [...state, item]
    }
    case 'REMOVE':
      return state.filter((i) => i.id !== action.payload)
    case 'UPDATE_QTY':
      return state.map((i) => (i.id === action.payload.id ? { ...i, quantity: action.payload.quantity } : i))
    case 'CLEAR':
      return []
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [])

  // hydrate
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) dispatch({ type: 'HYDRATE', payload: JSON.parse(raw) })
    } catch (e) {
      console.error('Failed to read cart from storage', e)
    }
  }, [])

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch (e) {
      console.error('Failed to write cart to storage', e)
    }
  }, [cart])

  const addToCart = (product, quantity = 1) => {
    dispatch({ type: 'ADD', payload: { ...product, quantity } })
  }

  const removeFromCart = (id) => dispatch({ type: 'REMOVE', payload: id })

  const updateQuantity = (id, quantity) => dispatch({ type: 'UPDATE_QTY', payload: { id, quantity } })

  const clearCart = () => dispatch({ type: 'CLEAR' })

  const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, subtotal }}>
      {children}
    </CartContext.Provider>
  )
}

export default CartContext
