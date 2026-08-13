import React, { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import PRODUCTS from '../data/products'

export default function Home() {
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('popular')
  const [query, setQuery] = useState('')

  const categories = useMemo(() => ['all', ...new Set(PRODUCTS.map((p) => p.category))], [])

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => category === 'all' ? true : p.category === category)
    if (query) list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    if (sort === 'price_asc') list = list.slice().sort((a,b) => a.price - b.price)
    if (sort === 'price_desc') list = list.slice().sort((a,b) => b.price - a.price)
    if (sort === 'rating') list = list.slice().sort((a,b) => b.rating - a.rating)
    return list
  }, [category, sort, query])

  return (
    <div className="container py-4">
      <h1>Products</h1>

      <div className="row mb-3">
        <div className="col-md-4">
          <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="col-md-4">
          <select className="form-select" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="popular">Popular</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
        <div className="col-md-4">
          <input className="form-control" placeholder="Search products" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="row">
        {filtered.map((p) => (
          <div key={p.id} className="col-md-4">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  )
}
