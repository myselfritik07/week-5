import React, { useEffect, useState } from 'react'

const STORAGE_KEY = 'ae_reviews_v1'

function loadReviews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch (e) {
    return {}
  }
}

export default function Reviews({ productId }) {
  const [reviewsByProduct, setReviewsByProduct] = useState({})
  const [form, setForm] = useState({ name: '', rating: 5, comment: '' })

  useEffect(() => {
    setReviewsByProduct(loadReviews())
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const reviews = { ...reviewsByProduct }
    reviews[productId] = reviews[productId] || []
    reviews[productId].push({ ...form, createdAt: Date.now() })
    setReviewsByProduct(reviews)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews))
    setForm({ name: '', rating: 5, comment: '' })
  }

  const list = reviewsByProduct[productId] || []

  return (
    <div>
      <h4>Reviews</h4>
      {list.length === 0 ? <p>No reviews yet.</p> : (
        <ul className="list-group mb-3">
          {list.map((r, idx) => (
            <li key={idx} className="list-group-item">
              <div className="d-flex justify-content-between">
                <strong>{r.name}</strong>
                <span>{r.rating}★</span>
              </div>
              <p className="mb-0">{r.comment}</p>
            </li>
          ))}
        </ul>
      )}

      <form onSubmit={submit} className="card p-3">
        <div className="mb-2">
          <input className="form-control" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </div>
        <div className="mb-2">
          <select className="form-select" value={form.rating} onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}>
            {[5,4,3,2,1].map((n) => <option key={n} value={n}>{n} ★</option>)}
          </select>
        </div>
        <div className="mb-2">
          <textarea className="form-control" placeholder="Comment" value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} required />
        </div>
        <button className="btn btn-primary">Submit review</button>
      </form>
    </div>
  )
}
