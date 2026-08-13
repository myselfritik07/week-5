import { test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import App from '../App'
import { CartProvider } from '../context/CartContext'

test('renders product list heading', async () => {
  render(
    <CartProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CartProvider>
  )
  const heading = await screen.findByText(/Products/i)
  expect(heading).toBeTruthy()
})
