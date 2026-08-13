import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import PRODUCTS from '../data/products'

export default function SearchAutocomplete() {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)

  const results = q ? PRODUCTS.filter((p) => p.name.toLowerCase().includes(q.toLowerCase())).slice(0,5) : []

  return (
    <div className="position-relative me-3" style={{ minWidth: 240 }}>
      <input
        className="form-control"
        placeholder="Search products..."
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true) }}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onFocus={() => q && setOpen(true)}
      />
      {open && results.length > 0 && (
        <div className="list-group position-absolute w-100" style={{ zIndex: 2000 }}>
          {results.map((r) => (
            <Link key={r.id} to={`/product/${r.id}`} className="list-group-item list-group-item-action">
              {r.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
