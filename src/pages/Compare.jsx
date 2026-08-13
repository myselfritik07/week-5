import React, { useContext } from 'react'
import CompareContext from '../context/CompareContext'

export default function Compare() {
  const { items, clearCompare } = useContext(CompareContext)

  if (items.length === 0) return <div className="container py-4">No items selected for comparison.</div>

  return (
    <div className="container py-4">
      <h1>Compare Products</h1>
      <div className="row">
        {items.map((p) => (
          <div key={p.id} className="col-md-4">
            <div className="card">
              <img src={p.image} className="card-img-top" alt={p.name} loading="lazy" />
              <div className="card-body">
                <h5>{p.name}</h5>
                <p>Price: ${p.price.toFixed(2)}</p>
                <p>Rating: {p.rating}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3">
        <button className="btn btn-outline-secondary" onClick={clearCompare}>Clear Comparison</button>
      </div>
    </div>
  )
}
