import React, { createContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'ae_compare_v1'
const CompareContext = createContext(null)

export function CompareProvider({ children }) {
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

  const toggleCompare = (product) => {
    setItems((prev) => (prev.find((p) => p.id === product.id) ? prev.filter((p) => p.id !== product.id) : [...prev, product]))
  }

  const isCompared = (id) => items.some((p) => p.id === id)

  const clearCompare = () => setItems([])

  return <CompareContext.Provider value={{ items, toggleCompare, isCompared, clearCompare }}>{children}</CompareContext.Provider>
}

export default CompareContext
