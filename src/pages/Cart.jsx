import React, { useContext } from 'react'
import CartContext from '../context/CartContext'

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, subtotal, clearCart } = useContext(CartContext)

  const taxRate = 0.08
  const tax = subtotal * taxRate
  const total = subtotal + tax

  return (
    <div className="container py-4">
      <h1>Your Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Qty</th>
                  <th>Subtotal</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {cart.map((i) => (
                  <tr key={i.id}>
                    <td>{i.name}</td>
                    <td>${i.price.toFixed(2)}</td>
                    <td style={{ width: 120 }}>
                      <input
                        type="number"
                        min={1}
                        className="form-control"
                        value={i.quantity}
                        onChange={(e) => updateQuantity(i.id, Math.max(1, Number(e.target.value) || 1))}
                      />
                    </td>
                    <td>${(i.price * i.quantity).toFixed(2)}</td>
                    <td>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => removeFromCart(i.id)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="d-flex justify-content-end">
            <div style={{ width: 360 }}>
              <div className="card p-3">
                <div className="d-flex justify-content-between">
                  <div>Subtotal</div>
                  <div>${subtotal.toFixed(2)}</div>
                </div>
                <div className="d-flex justify-content-between">
                  <div>Tax</div>
                  <div>${tax.toFixed(2)}</div>
                </div>
                <hr />
                <div className="d-flex justify-content-between fw-bold">
                  <div>Total</div>
                  <div>${total.toFixed(2)}</div>
                </div>
                <div className="mt-3">
                  <button className="btn btn-primary w-100">Proceed to Checkout</button>
                </div>
                <div className="mt-2">
                  <button className="btn btn-outline-secondary w-100" onClick={clearCart}>Clear Cart</button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
