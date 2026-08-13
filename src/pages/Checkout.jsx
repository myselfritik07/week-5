import React from 'react'

export default function Checkout() {
  return (
    <div className="container py-4">
      <h1>Checkout</h1>
      <div className="row">
        <div className="col-md-6">
          <form className="card p-3">
            <h5>Shipping</h5>
            <div className="mb-2">
              <input className="form-control" placeholder="Full name" required />
            </div>
            <div className="mb-2">
              <input className="form-control" placeholder="Address" required />
            </div>
            <div className="mb-2">
              <input className="form-control" placeholder="City" required />
            </div>
            <div className="mb-2">
              <input className="form-control" placeholder="Postal code" required />
            </div>
            <button className="btn btn-primary">Place Order</button>
          </form>
        </div>
        <div className="col-md-6">
          <div className="card p-3">
            <h5>Order Summary</h5>
            <p>Summary will appear here.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
