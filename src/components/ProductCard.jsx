import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { sanitizePath } from '../utils/routerSafe'
import CartContext from '../context/CartContext'
import WishlistContext from '../context/WishlistContext'
import CompareContext from '../context/CompareContext'

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext)
  const { toggleWishlist, isWishlisted } = useContext(WishlistContext)
  const { toggleCompare, isCompared } = useContext(CompareContext)

  return (
    <div className="card mb-3">
      <img
        src={product.image}
        className="card-img-top"
        alt={product.name}
        style={{ objectFit: 'cover', height: 200 }}
        loading="lazy"
      />
      <div className="card-body">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">${product.price.toFixed(2)}</p>
        <div className="d-flex gap-2">
          <Link to={sanitizePath(`/product/${product.id}`)} className="btn btn-outline-primary">
            View
          </Link>
          <button className="btn btn-primary" onClick={() => addToCart(product, 1)}>
            Add to cart
          </button>
        </div>
        <div className="mt-2 d-flex gap-2">
          <button className="btn btn-sm btn-outline-secondary" onClick={() => toggleWishlist(product)}>
            {isWishlisted(product.id) ? 'Remove Wishlist' : 'Add Wishlist'}
          </button>
          <button className="btn btn-sm btn-outline-secondary" onClick={() => toggleCompare(product)}>
            {isCompared(product.id) ? 'Remove Compare' : 'Compare'}
          </button>
        </div>
      </div>
    </div>
  )
}
