import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { CompareProvider } from './context/CompareContext'

const Home = lazy(() => import('./pages/Home'))
const Product = lazy(() => import('./pages/Product'))
const Cart = lazy(() => import('./pages/Cart'))
const Compare = lazy(() => import('./pages/Compare'))
const Checkout = lazy(() => import('./pages/Checkout'))

export default function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <CompareProvider>
          <Header />
          <Suspense fallback={<div className="p-4">Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<Product />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </Suspense>
        </CompareProvider>
      </WishlistProvider>
    </CartProvider>
  )
}
